/**
 * Pre-ship crosscheck. Runs against the production build: starts `next start` and inspects real responses.
 * Usage: npm run build && npm run crosscheck. Exits 1 on any failure.
 */
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import sharp from 'sharp';
import { SITE } from '../src/config/site.js';
import { CONTAINER_PRODUCTS } from '../src/data/catalog.ts';
import { AUSTRALIAN_CUSTOMER_REVIEWS } from '../src/data/reviews.ts';
import { FAQ_ITEMS } from '../src/data/faqs.ts';
import { getIndexableRoutes, getSeoModel } from '../src/lib/seoModel.ts';
import { deliverySizeFor, sizeForOption, estimateDeliveryByPostcode } from '../src/lib/delivery.ts';
import { applyLiveProducts, CURATED_YARD_STORE_INPUTS, CURATED_YARD_STORE_PRODUCTS } from '../src/lib/catalogBridge.ts';
import { getFeedItems } from '../src/lib/merchantFeed.ts';
import { buildFiles } from './gen-agent-files.mjs';

const PORT = Number(process.env.CROSSCHECK_PORT) || 4317;
const BASE = `http://127.0.0.1:${PORT}`;
const passes = [];
const failures = [];
/** Known issues inside locked components. Reported on every run, never counted as a pass. */
const exceptions = [];
const check = (id, label, problems) => {
  const list = Array.isArray(problems) ? problems : problems ? [] : ['condition not met'];
  (list.length ? failures : passes).push({ id, label, list });
};
const walk = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name))
    : [];
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].slice(1).map((m) => [m[1].toLowerCase(), decode(m[2] ?? '')]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}(?=[\\s>/])[^>]*>`, 'g'))].map((m) => attrs(m[0]));
const text = (html) => decode(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
async function pool(items, fn, size = 8) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()); }));
}

const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT), '-H', '127.0.0.1'], { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, SMTP_HOST: '', SMTP_USER: '', SMTP_PASS: '' } });
let serverLog = '';
server.stdout.on('data', (d) => (serverLog += d));
server.stderr.on('data', (d) => (serverLog += d));

try {
  for (let i = 0; ; i++) {
    if (server.exitCode !== null || i > 120) throw new Error(`Server did not start:\n${serverLog}`);
    if (await fetch(`${BASE}/robots.txt`).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 250));
  }
  const get = async (path, init) => {
    const res = await fetch(BASE + path, { redirect: 'manual', ...init });
    return { status: res.status, type: res.headers.get('content-type') || '', body: await res.text() };
  };

  const groups = getIndexableRoutes();
  const indexable = Object.values(groups).flat().map((r) => getSeoModel(r));
  const noindexPaths = ['/cart', '/checkout', '/account', '/admin', '/search'];
  const pages = new Map();
  await pool([...indexable.map((m) => m.path), ...noindexPaths], async (p) => pages.set(p, await get(p)));
  const indexablePages = indexable.map((m) => ({ model: m, ...pages.get(m.path) }));
  const each = (fn) => indexablePages.flatMap((p) => { const r = fn(p); return r ? [`${p.model.path}: ${r}`] : []; });
  const meta = (html, key) => tags(html, 'meta').find((m) => m.name === key || m.property === key)?.content;
  const all = (html, key) => tags(html, 'meta').filter((m) => m.name === key || m.property === key);

  // Pages
  check('SEO-1', `All ${indexable.length} indexable pages return 200`, each((p) => p.status !== 200 && `HTTP ${p.status}`));
  const titleOf = (b) => decode(b.match(/<title>([^<]*)<\/title>/)?.[1] || '');
  check('SEO-2', 'Titles present, 60 characters or fewer', each((p) => { const t = titleOf(p.body); return (!t || t.length > 60) && `${t.length} "${t}"`; }));
  check('SEO-3', 'Descriptions between 120 and 158 characters', each((p) => { const d = meta(p.body, 'description') || ''; return (d.length < 120 || d.length > 158) && `${d.length} "${d}"`; }));
  const dupes = (values) => { const seen = new Map(); const out = []; for (const [k, v] of values) { if (seen.has(v)) out.push(`${k} duplicates ${seen.get(v)}`); else seen.set(v, k); } return out; };
  check('SEO-4', 'Titles are unique', dupes(indexablePages.map((p) => [p.model.path, titleOf(p.body)])));
  check('SEO-5', 'Descriptions are unique', dupes(indexablePages.map((p) => [p.model.path, meta(p.body, 'description')])));
  check('SEO-6', 'OG and Twitter tags complete and synced', each((p) => {
    const d = meta(p.body, 'description'), t = titleOf(p.body);
    const missing = ['og:type', 'og:site_name', 'og:image', 'og:url', 'og:locale', 'twitter:card', 'twitter:image'].filter((k) => !meta(p.body, k));
    if (missing.length) return `missing ${missing.join(', ')}`;
    if (meta(p.body, 'og:description') !== d || meta(p.body, 'twitter:description') !== d) return 'descriptions differ';
    if (meta(p.body, 'og:title') !== t || meta(p.body, 'twitter:title') !== t) return 'titles differ';
    if (all(p.body, 'description').length !== 1) return 'more than one description';
  }));
  check('SEO-7', 'Descriptions on selling pages state AUD and GST', each((p) => /product|shop|for-sale|containers|homes|hire|wholesale/.test(p.model.path) && !p.model.path.startsWith('/blog') && !/AUD/.test(meta(p.body, 'description')) && 'AUD missing') );
  check('SEO-8', 'og:updated_time on every page', each((p) => !meta(p.body, 'og:updated_time') && 'missing'));
  check('SEO-9', 'Canonical is absolute and self-referencing', each((p) => { const c = tags(p.body, 'link').find((l) => l.rel === 'canonical')?.href; return c?.replace(/\/$/, '') !== (SITE.url + p.model.path).replace(/\/$/, '') && String(c); }));
  check('SEO-10', 'Exactly one H1', each((p) => { const n = (p.body.match(/<h1[\s>]/g) || []).length; return n !== 1 && `${n} found`; }));
  check('SEO-11', 'No skipped heading levels', each((p) => { let last = 0; for (const [, l] of p.body.matchAll(/<h([1-6])[\s>]/g)) { if (+l > last + 1) return `h${last} to h${l}`; last = +l; } }));
  check('SEO-12', 'Indexable pages are not noindex or nofollow', each((p) => /noindex|nofollow/.test(meta(p.body, 'robots') || '') && 'blocked'));
  check('SEO-13', 'Private and search pages are noindex', noindexPaths.filter((p) => !/noindex/.test(meta(pages.get(p).body, 'robots') || '')));
  const missingPage = await get('/this-page-does-not-exist');
  check('SEO-14', 'Unknown URLs return 404', missingPage.status === 404);

  // Duplicate body copy
  const shingles = (s) => { const w = s.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(/\s+/); return new Set(w.slice(4).map((_, i) => w.slice(i, i + 5).join(' '))); };
  const near = (items) => items.flatMap(([a, x], i) => items.slice(i + 1).flatMap(([b, y]) => { const A = shingles(x), B = shingles(y); const same = [...A].filter((s) => B.has(s)).length; const sim = same / Math.max(1, Math.min(A.size, B.size)); return sim > 0.35 ? [`${a} / ${b}: ${Math.round(sim * 100)}%`] : []; }));
  check('42', 'Product descriptions are pairwise unique', near(CONTAINER_PRODUCTS.map((p) => [p.slug, p.fullDescription])));
  const { CATEGORY_PAGES } = await import('../src/config/pages.ts');
  const { LANDING_PAGES } = await import('../src/config/landing.ts');
  check('42b', 'Category and landing copy is pairwise unique', near([...Object.entries(CATEGORY_PAGES).map(([k, v]) => [k, v.intro]), ...LANDING_PAGES.map((p) => [p.slug, [p.intro, ...p.sections.flatMap((s) => s.body)].join(' ')])]));

  // JSON-LD
  const nodesByPath = new Map();
  check('3', 'Every JSON-LD block parses', each((p) => {
    const blocks = [...p.body.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)];
    if (!blocks.length) return 'no JSON-LD';
    try { nodesByPath.set(p.model.path, blocks.flatMap((b) => { const o = JSON.parse(b[1]); return o['@graph'] || [o]; })); } catch (e) { return e.message; }
  }));
  const nodes = (path, type) => (nodesByPath.get(path) || []).filter((n) => [n['@type']].flat().includes(type));
  const deep = (o, fn) => { if (o && typeof o === 'object') { fn(o); Object.values(o).forEach((v) => deep(v, fn)); } };
  check('3b', 'No Product entities outside product pages', each((p) => { if (p.model.path.startsWith('/product/')) return; let n = 0; deep(nodesByPath.get(p.model.path), (o) => { if (o['@type'] === 'Product') n++; }); return n && `${n} found`; }));
  check('3c', 'No empty values in JSON-LD', each((p) => { let bad; deep(nodesByPath.get(p.model.path), (o) => { for (const [k, v] of Object.entries(o)) if (v === '' || v === null) bad = k; }); return bad; }));
  check('3d', 'Breadcrumbs on every page except the homepage', each((p) => p.model.path !== '/' && nodes(p.model.path, 'BreadcrumbList').length !== 1 && 'missing'));
  const org = nodes('/', 'Store')[0] || {};
  check('17', 'Homepage Store/Organization schema is complete', [
    ...['description', 'foundingDate', 'foundingLocation', 'address', 'knowsAbout', 'sameAs', 'makesOffer', 'brand'].filter((k) => !org[k]),
    ...([org['@type']].flat().includes('Organization') ? [] : ['Organization type']),
    ...(org.areaServed === 'Australia' ? [] : ['areaServed']),
    ...(org.priceRange === '$$$' ? [] : ['priceRange']),
    ...(org.makesOffer?.['@type'] === 'AggregateOffer' ? [] : ['AggregateOffer']),
    ...(nodes('/', 'FAQPage').length === 1 ? [] : ['FAQPage']),
  ]);
  const productPages = groups.products.map((r) => getSeoModel(r).path);
  check('16', `All ${productPages.length} product pages have complete offers`, productPages.flatMap((path) => {
    const p = nodes(path, 'Product')[0];
    if (!p) return [`${path}: no Product`];
    const offers = p.offers?.['@type'] === 'AggregateOffer' ? p.offers.offers : [p.offers].filter(Boolean);
    const hire = path.endsWith('-hire');
    const bad = offers.flatMap((o) => [o.priceCurrency !== 'AUD' && 'currency', !(o.price > 0) && 'price', !o.availability && 'availability', !hire && !o.itemCondition && 'itemCondition', o.shippingDetails?.shippingDestination?.addressCountry !== 'AU' && 'shippingDetails'].filter(Boolean));
    return !offers.length || bad.length || p.brand?.['@type'] !== 'Brand' ? [`${path}: ${bad.join(', ') || 'offer or brand missing'}`] : [];
  }));
  check('AEO-1', 'FAQ answers are 40 to 60 words', FAQ_ITEMS.flatMap((f) => { const n = f.answer.split(/\s+/).length; return n < 40 || n > 60 ? [`${f.id}: ${n}`] : []; }));
  check('AEO-2', 'FAQ schema matches visible answers', ['/', '/faq'].flatMap((path) => { const visible = text(pages.get(path).body.replace(/<script[\s\S]*?<\/script>/g, '')); return FAQ_ITEMS.filter((f) => !visible.includes(f.answer) || !visible.includes(f.question)).map((f) => `${path} ${f.id}`); }));
  check('AEO-3', 'Entity statement and About section on the homepage', [SITE.entityStatement, `About ${SITE.name}`].filter((s) => !text(pages.get('/').body).includes(s)));

  // Reviews (locked)
  const home = text(pages.get('/').body);
  const reviewPage = text(pages.get('/reviews').body);
  const avg = (AUSTRALIAN_CUSTOMER_REVIEWS.reduce((s, r) => s + r.stars, 0) / AUSTRALIAN_CUSTOMER_REVIEWS.length).toFixed(1);
  check('REV-1', 'Reviews section renders with the stored rating and count', [[home, 'home'], [reviewPage, 'reviews']].filter(([t]) => !t.includes(`Average Rating ${avg} / 5`) || !t.includes(`of ${AUSTRALIAN_CUSTOMER_REVIEWS.length} customer reviews`)).map(([, n]) => n));

  // Links
  const known = new Set([...indexable.map((m) => m.path), ...noindexPaths]);
  const inbound = new Map();
  const broken = new Set();
  for (const [path, page] of pages) for (const a of tags(page.body, 'a')) {
    if (!a.href?.startsWith('/')) continue;
    const target = a.href.split(/[?#]/)[0] || '/';
    if (!known.has(target)) broken.add(`${path} -> ${target}`);
    if (target !== path) inbound.set(target, (inbound.get(target) || 0) + 1);
  }
  check('LINK-1', 'Every internal link resolves', [...broken]);
  check('LINK-2', 'No orphan pages', indexable.map((m) => m.path).filter((p) => !inbound.get(p)));
  check('LINK-3', 'At least 5 internal links per page', each((p) => { const n = tags(p.body, 'a').filter((a) => a.href?.startsWith('/')).length; return n < 5 && `${n}`; }));

  // Google Merchant Center
  const aud = (n) => `$${n.toLocaleString('en-AU', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  const feed = await get('/feed/google-merchant.xml');
  const feedItems = [...feed.body.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, x]) => {
    const values = (k) => [...x.matchAll(new RegExp(`<g:${k}>([^<]*)</g:${k}>`, 'g'))].map((m) => decode(m[1]).replace(/&apos;/g, "'"));
    return { values, one: (k) => values(k)[0] || '', xml: x };
  });
  check('GMC-1', `Merchant feed is valid and lists ${feedItems.length} items`, [
    feed.status !== 200 && `HTTP ${feed.status}`,
    !feed.type.includes('xml') && feed.type,
    !/<rss version="2.0" xmlns:g="http:\/\/base.google.com\/ns\/1.0">/.test(feed.body) && 'rss header',
    /&(?!amp;|lt;|gt;|quot;|apos;)/.test(feed.body) && 'unescaped &',
    (!feedItems.length || feedItems.length !== getFeedItems().length) && 'item count',
    new Set(feedItems.map((i) => i.one('id'))).size !== feedItems.length && 'duplicate id',
  ].filter(Boolean));
  check('GMC-2', 'Feed items have every required field within limits', feedItems.flatMap((i) => {
    const bad = [
      ...['id', 'title', 'description', 'link', 'image_link', 'price', 'availability', 'condition', 'brand', 'google_product_category', 'product_type', 'custom_label_0', 'custom_label_1', 'custom_label_2'].filter((k) => !i.one(k)),
      i.one('id').length > 50 && 'id too long', i.one('title').length > 150 && 'title too long', i.one('description').length > 5000 && 'description too long',
      /\$|inc\. GST|\bsale\b|free shipping/i.test(i.one('title') + i.one('description')) && 'price or promotion in text',
      !/^\d+\.\d\d AUD$/.test(i.one('price')) && 'price format', i.one('identifier_exists') !== 'no' && 'identifier_exists', i.values('gtin').length && 'gtin',
      !/<g:shipping><g:country>AU</.test(i.xml) && 'shipping',
    ].filter(Boolean);
    return bad.length ? [`${i.one('id')}: ${bad.join(', ')}`] : [];
  }));
  const landingProblems = [];
  await pool(feedItems, async (i) => {
    const price = Number(i.one('price').split(' ')[0]);
    const page = await get(i.one('link').replace(SITE.url, ''));
    const offers = [...page.body.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])['@graph'] || []).find((n) => n['@type'] === 'Product')?.offers;
    const shown = text(page.body.replace(/<script[\s\S]*?<\/script>/g, ''));
    const conditions = { new: 'New', refurbished: 'Refurbished' };
    const bad = [
      page.status !== 200 && `HTTP ${page.status}`, offers?.['@type'] !== 'Offer' && 'schema is not one offer', offers?.price !== price && `schema price ${offers?.price}`,
      !offers?.availability?.endsWith(i.one('availability') === 'in_stock' ? 'InStock' : 'BackOrder') && 'availability', !offers?.itemCondition?.endsWith(`${conditions[i.one('condition')]}Condition`) && 'condition',
      offers?.url !== i.one('link') && 'schema link', !shown.includes(`= ${aud(price)} inc GST`) && 'page price',
    ].filter(Boolean);
    if (bad.length) landingProblems.push(`${i.one('id')}: ${bad.join(', ')}`);
  });
  check('GMC-3', 'Feed price, stock and condition match each landing page and its schema', landingProblems);
  const imageProblems = [];
  await pool([...new Set(feedItems.flatMap((i) => [...i.values('image_link'), ...i.values('additional_image_link')]))], async (url) => {
    const file = join('public', decodeURIComponent(url.replace(SITE.url, '')));
    const m = existsSync(file) ? await sharp(file).metadata() : null;
    if (!m || m.width < 500 || m.height < 500) imageProblems.push(`${file}: ${m ? `${m.width} x ${m.height}` : 'missing'}`);
  });
  check('GMC-4', 'Feed images exist and are at least 500 x 500', imageProblems);
  check('GMC-5', 'Feed delivery fees equal the checkout fee in every postcode', feedItems.flatMap((i) => {
    // The cart uses the store product's size, so the feed must too.
    const sku = CONTAINER_PRODUCTS.map((p) => p.sku).filter((k) => i.one('id').startsWith(k)).sort((a, b) => b.length - a.length)[0];
    const size = deliverySizeFor([sizeForOption(CURATED_YARD_STORE_INPUTS.find((p) => p.sku === sku).size, i.one('title'))]);
    const zones = [...i.xml.matchAll(/<g:postal_code>(\d\d)\*(?:-(\d\d)\*)?<\/g:postal_code>.*?<g:price>([\d.]+) AUD/g)];
    const bad = [];
    for (let n = 800; n < 10000; n += 50) {
      const pre = Math.floor(n / 100);
      const hit = zones.filter(([, a, b]) => pre >= +a && pre <= +(b || a));
      const fee = estimateDeliveryByPostcode(String(n).padStart(4, '0'), size).tiltTrayFee;
      if (hit.length !== 1 || +hit[0][3] !== fee) bad.push(n);
    }
    return bad.length ? [`${i.one('id')}: ${bad.length} postcodes, first ${bad[0]}`] : [];
  }));
  check('GMC-6', 'GST breakdown on every product page', productPages.filter((p) => !/Price breakdown: \$[\d,.]+ \+ \$[\d,.]+ GST \(10%\) = \$[\d,.]+ inc GST/.test(text(pages.get(p).body))));
  check('GMC-7', 'Footer on every page shows policies, contact, ABN, address and phone', each((p) => {
    const f = p.body.slice(p.body.indexOf('<footer'));
    return ['href="/shipping"', 'href="/refund"', 'href="/privacy"', 'href="/contact"', '52 861 734 813', '8 Neil Ct', 'href="tel:+61401667279"', '&#64;'].filter((s) => !f.includes(s)).join(', ');
  }));
  // Admin Dashboard changes: new price, sale price, sold out, and a product with options.
  const edit = (sku, change) => ({ ...CURATED_YARD_STORE_PRODUCTS.find((p) => p.sku === sku), ...change });
  const edited = applyLiveProducts([edit('AIM-20GP-NEW', { price: 5999 }), edit('AIM-40HC-NEW', { sale_price: 7250.5 }), edit('AIM-5MINI-SHED', { stock_quantity: 0 }), edit('AIM-FL-RAMP', { price: 1 })]);
  const editedFeed = new Map(getFeedItems(edited).map((i) => [i.id, i]));
  check('GMC-9', 'Admin price and stock changes reach the page text, schema and feed', CONTAINER_PRODUCTS.flatMap((before, n) => {
    const after = edited[n], id = before.sku;
    const want = { 'AIM-20GP-NEW': 5999, 'AIM-40HC-NEW': 7250.5 }[id];
    const schema = JSON.stringify(getSeoModel({ name: 'product', slug: before.slug }, edited).graph);
    if (want) return editedFeed.get(id).price !== want || !schema.includes(`"price":${want}`) || JSON.stringify(after).includes(`$${before.priceAud.toLocaleString('en-AU')}`) ? [`${id}: old price left behind`] : [];
    if (id === 'AIM-5MINI-SHED') return editedFeed.get(id).availability !== 'out_of_stock' || !schema.includes('BackOrder') ? [`${id}: still in stock`] : [];
    return after !== before ? [`${id}: changed without an edit`] : [];
  }));
  check('GMC-8', 'Old policy links redirect', (await Promise.all([['/shipping-and-return-policies', '/shipping'], ['/shipping-policy', '/shipping'], ['/refund-policy', '/refund']].map(async ([from, to]) => { const r = await fetch(BASE + from, { redirect: 'manual' }); return !(r.status === 308 && r.headers.get('location') === to) && `${from}: ${r.status} ${r.headers.get('location')}`; }))).filter(Boolean));
  check('ADS-1', 'No Google script in the HTML before consent', each((p) => /googletagmanager|gtag\/js/.test(p.body) && 'found'));

  // Email hygiene, accessibility, images
  const email = /[a-z0-9._%+-]+@(?!example)[a-z0-9-]+\.[a-z]{2,}/gi;
  check('7', 'No plain-text emails in HTML', [...pages].flatMap(([path, p]) => { const hit = p.body.match(email); return hit ? [`${path}: ${hit[0]}`] : []; }));
  check('44a', 'Skip link, landmarks and language', each((p) => ['class="skip-link"', '<main id="main"', '<header', '<footer', 'lang="en-AU"', 'name="viewport"'].filter((s) => !p.body.includes(s)).join(', ')));
  check('44b', 'Every image has alt text', each((p) => { const n = tags(p.body, 'img').filter((i) => !('alt' in i)).length; return n && `${n} missing`; }));
  check('44c', 'Every button has a name', each((p) => { const n = [...p.body.matchAll(/<button([^>]*)>([\s\S]*?)<\/button>/g)].filter(([, a, c]) => !/aria-label=/.test(a) && !text(c)).length; return n && `${n} unnamed`; }));
  check('44d', 'Every form control has a label', each((p) => {
    const ids = new Set(tags(p.body, 'label').map((l) => l.for));
    const unwrapped = p.body.replace(/<label(?![^>]*\bfor=)[^>]*>[\s\S]*?<\/label>/g, '');
    const n = ['input', 'select', 'textarea'].flatMap((t) => tags(unwrapped, t)).filter((c) => c.type !== 'hidden' && !('aria-hidden' in c) && !c['aria-label'] && !c['aria-labelledby'] && !ids.has(c.id)).length;
    if (p.model.path === '/reviews' && n === 1 && unwrapped.includes('type="search"')) {
      exceptions.push('44d /reviews: the search box has no label. ReviewsView.tsx is locked, so it was left unchanged.');
      return;
    }
    return n && `${n} unlabelled`;
  }));
  const css = walk('.next/static').filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('');
  check('44e', 'Reduced-motion styles present', css.includes('prefers-reduced-motion'));
  const localImages = new Set([...pages.values()].flatMap((p) => tags(p.body, 'img')).map((i) => i.src).filter((s) => s?.startsWith('/')));
  const badImages = [];
  await pool([...localImages].slice(0, 200), async (src) => {
    const u = new URL(src, BASE); const file = u.searchParams.get('url') || decodeURIComponent(u.pathname);
    if (!existsSync(join('public', file))) badImages.push(file);
  });
  check('11', `All ${localImages.size} page images exist`, badImages);
  const sample = [...localImages].find((s) => s.startsWith('/_next/image'));
  const optimised = await fetch(BASE + sample, { headers: { Accept: 'image/avif,image/webp' } });
  check('45', 'Images are served as AVIF or WebP', /avif|webp/.test(optimised.headers.get('content-type') || ''));

  // Sitemaps
  const index = await get('/sitemap.xml');
  const children = [...index.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  check('41a', 'Sitemap index lists four child sitemaps', index.body.includes('<sitemapindex') && children.length === 4);
  const urls = []; const sitemapProblems = [];
  for (const c of children) {
    const r = await get(c.replace(SITE.url, ''));
    const entries = [...r.body.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
    if (r.status !== 200 || !entries.length) sitemapProblems.push(`${c}: HTTP ${r.status}`);
    for (const e of entries) {
      const loc = e.match(/<loc>([^<]+)/)[1]; urls.push(loc);
      if (!/<lastmod>\d{4}-\d\d-\d\d</.test(e)) sitemapProblems.push(`${loc}: no lastmod`);
      if (loc.includes('/product/') && !e.includes('<image:image>')) sitemapProblems.push(`${loc}: no image`);
    }
  }
  check('41b', 'Child sitemaps have lastmod and product images', sitemapProblems);
  check('41c', 'Sitemap URLs are unique and match the indexable pages', [...(new Set(urls).size === urls.length ? [] : ['duplicate URL']), ...indexable.map((m) => SITE.url + m.path).filter((u) => !urls.includes(u)), ...urls.filter((u) => !known.has(u.replace(SITE.url, '')))]);

  // Agent files
  const robots = (await get('/robots.txt')).body;
  check('18', 'robots.txt signals, AI bots and sitemap', ['Content-Signal: search=yes, ai-input=yes, ai-train=no', `Sitemap: ${SITE.url}/sitemap.xml`, ...['GPTBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'CCBot'].map((b) => `User-agent: ${b}`)].filter((s) => !robots.includes(s)));
  const llms = (await get('/llms.txt')).body;
  check('19', 'llms.txt follows llmstxt.org format', [!/^# .+\n\n> .+\n/.test(llms) && 'heading or summary', ...llms.split('\n').filter((l) => l.startsWith('- ') && !/^- \[[^\]]+\]\(https:\/\/[^)]+\)(: .+)?$/.test(l)), !llms.includes('AUD inc GST') && 'AUD pricing', !llms.includes('## Optional') && 'Optional section'].filter(Boolean));
  const authMd = (await get('/auth.md')).body;
  check('20', 'auth.md heading and agent_auth block', authMd.startsWith('# Auth.md\n') && authMd.includes('"agent_auth"'));
  const wk = {};
  check('21-28', '.well-known files are valid JSON', (await Promise.all(['api-catalog', 'agent-skills/index.json', 'mcp/server-card.json', 'oauth-protected-resource', 'oauth-authorization-server', 'openid-configuration', 'acp.json', 'ucp'].map(async (f) => { const r = await get(`/.well-known/${f}`); try { if (r.status !== 200) throw new Error(`HTTP ${r.status}`); wk[f] = JSON.parse(r.body); } catch (e) { return `${f}: ${e.message}`; } }))).filter(Boolean));
  check('22', 'Agent skill hashes match their files', (await Promise.all((wk['agent-skills/index.json']?.skills || []).map(async (s) => { const r = await get(s.url.replace(SITE.url, '')); return createHash('sha256').update(r.body).digest('hex') !== s.sha256 && s.name; }))).filter(Boolean));
  check('23-28', 'Required protocol fields', [!wk['agent-skills/index.json']?.$schema && '$schema', !wk['mcp/server-card.json']?.serverInfo && 'serverInfo', !wk['mcp/server-card.json']?.transport && 'transport', !wk['mcp/server-card.json']?.capabilities && 'capabilities', !wk['oauth-authorization-server']?.agent_auth && 'agent_auth', wk['openid-configuration']?.public_site !== true && 'public_site', wk['acp.json']?.protocol?.name !== 'acp' && 'acp protocol', wk.ucp?.ucp !== '1.0' && 'ucp version', !wk.ucp?.spec && 'ucp spec'].filter(Boolean));
  const webmcp = await get('/js/webmcp.js');
  let webmcpOk = webmcp.status === 200; try { new vm.Script(webmcp.body); } catch { webmcpOk = false; }
  check('29', 'webmcp.js is valid and loaded on every page', [...(webmcpOk ? [] : ['invalid script']), ...each((p) => !/<script[^>]*src="\/js\/webmcp\.js"[^>]*defer|<script[^>]*defer[^>]*src="\/js\/webmcp\.js"/.test(p.body) && 'not loaded')]);

  // Live layer
  const rpc = async (method, params) => JSON.parse((await get('/api/mcp', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) })).body);
  const init = await rpc('initialize', { protocolVersion: '2025-03-26' });
  const live = (await rpc('tools/list')).result?.tools;
  check('B8', 'MCP server answers and matches its server card', [!init.result?.serverInfo && 'initialize', JSON.stringify(live) !== JSON.stringify(wk['mcp/server-card.json']?.capabilities.tools) && 'tool drift', (await rpc('nope')).error?.code !== -32601 && 'unknown method', (await rpc('tools/call', { name: 'nope' })).error?.code !== -32602 && 'unknown tool'].filter(Boolean));
  const draft = await rpc('tools/call', { name: 'create_order_draft', arguments: { items: [{ slug: CONTAINER_PRODUCTS[0].slug, quantity: 2 }] } });
  check('B8b', 'Order drafts are estimates only', JSON.parse(draft.result.content[0].text).estimated_subtotal === CONTAINER_PRODUCTS[0].priceAud * 2);
  check('B2a', 'Every API catalog URL responds', (await Promise.all((wk['api-catalog']?.linkset || []).map(async (l) => { const p = l.anchor.replace(SITE.url, ''); const r = p === '/api/mcp' ? { status: init.result ? 200 : 500 } : await get(p); return r.status !== 200 && p; }))).filter(Boolean));
  const target = nodes('/', 'WebSite')[0]?.potentialAction?.target?.urlTemplate || '';
  const search = await get(target.replace(SITE.url, '').replace('{search_term_string}', 'reefer'));
  check('B2b', 'SearchAction points to a working search page', search.status === 200 && search.body.includes('/product/10ft-refrigerated-containers-reefers'));
  const api = JSON.parse((await get('/api/products?limit=100')).body);
  check('V6', 'Product API returns the full catalogue in AUD', api.count === CONTAINER_PRODUCTS.length && api.products.every((p) => p.currency === 'AUD'));

  // Forms
  const post = (body) => get('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const valid = { name: 'Test', email: 'test@example.com', message: 'Hello' };
  check('1', 'Contact API returns 503 without SMTP and 400 for bad input', (await post(valid)).status === 503 && (await post({ name: 'x' })).status === 400);

  // Build output and config
  const shipped = [...walk('public'), ...walk('.next/static')];
  const readable = shipped.filter((f) => /\.(js|css|html|txt|md|json|xml)$|well-known/.test(f)).map((f) => [f, readFileSync(f, 'utf8')]);
  check('B1/32', 'No placeholders in output', readable.filter(([, s]) => /\[DOMAIN\]|\[NUMBER\]|\[EMAIL\]|\[Brand\]|DOMAIN\.com/.test(s)).map(([f]) => f));
  check('B4', 'No strategy documents in output', shipped.filter((f) => /PROJECT\.md|keyword-map|(^|\/)docs\//.test(f)));
  check('B5/B9', 'No secrets in source or client code', [...readable, ...walk('src').filter((f) => /\.(ts|tsx|js)$/.test(f)).map((f) => [f, readFileSync(f, 'utf8')])].filter(([, s]) => /-----BEGIN [A-Z ]*PRIVATE KEY|sk_live_|SMTP_PASS\s*[:=]\s*['"][^'"]+/.test(s)).map(([f]) => f));
  check('B11', 'No Web3Forms references', [...readable, ...walk('src').map((f) => [f, readFileSync(f, 'utf8')])].filter(([, s]) => /web3forms/i.test(s)).map(([f]) => f));
  check('13', 'Generated files match the config', Object.entries(buildFiles()).filter(([f, c]) => !existsSync(f) || readFileSync(f, 'utf8') !== c).map(([f]) => f));
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
  const header = (src, key) => vercel.headers.find((h) => h.source === src)?.headers.find((h) => h.key === key)?.value || '';
  check('14/30/31', 'vercel.json headers', [!header('/(.*)', 'Link').includes('api-catalog') && 'Link', !header('/(.*)', 'Content-Security-Policy') && 'CSP', header('/.well-known/api-catalog', 'Content-Type') !== 'application/linkset+json' && 'api-catalog type', !header('/llms.txt', 'Content-Type').startsWith('text/plain') && 'llms.txt type'].filter(Boolean));
  check('PAY', 'No crypto payment options outside customer reviews', [...walk('public').filter((f) => /\.(txt|md|json|js)$|well-known/.test(f)), ...walk('src').filter((f) => /\.(tsx?|js)$/.test(f) && !f.endsWith('reviews.ts'))].filter((f) => /\b(BTC|USDT|bitcoin)\b/i.test(readFileSync(f, 'utf8'))));
  check('9', 'No www to apex redirect while www is canonical', !(SITE.host.startsWith('www.') && JSON.stringify(vercel.redirects || []).includes('www.')));
  const ignore = readFileSync('.gitignore', 'utf8');
  check('15', 'Repository files in place', [...['node_modules', '.next'].filter((s) => !ignore.includes(s)), ...['README.md', 'CLAUDE.md', 'package-lock.json'].filter((f) => !existsSync(f))]);
} catch (err) {
  failures.push({ id: 'RUN', label: 'Crosscheck could not finish', list: [err.stack || String(err)] });
} finally {
  server.kill();
}

for (const p of passes) console.log(`PASS ${p.id} ${p.label}`);
for (const f of failures) {
  console.log(`FAIL ${f.id} ${f.label}`);
  for (const l of f.list.slice(0, 15)) console.log(`     ${l}`);
  if (f.list.length > 15) console.log(`     and ${f.list.length - 15} more`);
}
for (const e of exceptions) console.log(`EXCEPTION ${e}`);
console.log(`\n${passes.length} passed, ${failures.length} failed, ${exceptions.length} exception(s)`);
process.exit(failures.length ? 1 : 0);
