/**
 * Generates every domain-bearing static file from src/config/site.js and the catalogue.
 * Never hand-edit the output: change the config and run `npm run gen`.
 */
import { createHash } from 'node:crypto';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { LANDING_PAGES } from '../src/config/landing.ts';
import { CATEGORY_PAGES, BLOG_TITLES } from '../src/config/pages.ts';
import { SITE } from '../src/config/site.js';
import { BLOG_ARTICLES, BUSINESS_INFO, CATEGORY_SEO_DIRECTORY, CONTAINER_PRODUCTS } from '../src/data/catalog.ts';
import { MCP_TOOLS } from '../src/lib/agentCatalog.ts';
import { getIndexableRoutes, getSeoModel, priceRange } from '../src/lib/seoModel.ts';

const U = SITE.url;
const WA = `https://wa.me/${BUSINESS_INFO.whatsappDigits}`;
const PAYMENTS = ['bank-transfer', 'payid'];
const SUMMARY =
  'Australian supplier of new one-trip shipping containers, container hire, container homes, transportable buildings and forklift attachments. Prices in AUD inc GST with Australia-wide delivery.';
const PRIVATE = ['/api/contact', '/admin', '/account', '/cart', '/checkout'];
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-Web', 'Claude-SearchBot', 'PerplexityBot', 'Applebot', 'Amazonbot', 'Bytespider', 'CCBot', 'Google-Extended', 'Meta-ExternalAgent', 'cohere-ai'];

const json = (v) => `${JSON.stringify(v, null, 2)}\n`;
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const sha = (s) => createHash('sha256').update(s).digest('hex');
const money = (n) => `$${n.toLocaleString('en-AU', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`;

function categoryPrices(slug) {
  const items = CONTAINER_PRODUCTS.filter((p) => p.categorySlugs.includes(slug));
  const span = (list, unit) => {
    if (!list.length) return '';
    const low = Math.min(...list.map((p) => priceRange(p).low));
    const high = Math.max(...list.map((p) => priceRange(p).high));
    return `${low === high ? money(low) : `${money(low)} to ${money(high)}`}${unit}`;
  };
  const sale = span(items.filter((p) => p.categoryId !== 'container-hire'), ' AUD inc GST');
  const hire = span(items.filter((p) => p.categoryId === 'container-hire'), ' a week AUD inc GST');
  return [sale, hire && (sale ? `hire ${hire}` : hire)].filter(Boolean).join('; ');
}

export function buildFiles() {
  const files = {};
  const pub = (path, content) => (files[`public/${path}`] = content);

  // robots.txt: named groups do not inherit the * group, so private paths are repeated.
  const deny = PRIVATE.map((p) => `Disallow: ${p}`).join('\n');
  pub(
    'robots.txt',
    `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
${deny}

# AI crawlers: welcome to index product and content pages
${AI_BOTS.map((b) => `User-agent: ${b}\nContent-Signal: search=yes, ai-input=yes, ai-train=no\nAllow: /\n${deny}`).join('\n\n')}

Sitemap: ${U}/sitemap.xml

# Agent-readable resources
# llms.txt: ${U}/llms.txt
# API Catalog: ${U}/.well-known/api-catalog
# Agent Skills: ${U}/.well-known/agent-skills/index.json
# MCP Server Card: ${U}/.well-known/mcp/server-card.json
`
  );

  // Sitemaps
  const groups = getIndexableRoutes();
  for (const [name, routes] of Object.entries(groups)) {
    const urls = routes.map((route) => {
      const { path } = getSeoModel(route);
      const product = route.name === 'product' && CONTAINER_PRODUCTS.find((p) => p.slug === route.slug);
      const images = product
        ? [...new Set([product.image, ...(product.gallery || []).map((g) => g.src)])]
            .map((src) => `\n    <image:image><image:loc>${xml(U + encodeURI(src))}</image:loc></image:image>`)
            .join('')
        : '';
      return `  <url>\n    <loc>${xml(U + path)}</loc>\n    <lastmod>${SITE.updated}</lastmod>${images}\n  </url>`;
    });
    pub(
      `sitemaps/${name}.xml`,
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`
    );
  }
  pub(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(groups)
      .map((n) => `  <sitemap>\n    <loc>${U}/sitemaps/${n}.xml</loc>\n    <lastmod>${SITE.updated}</lastmod>\n  </sitemap>`)
      .join('\n')}\n</sitemapindex>\n`
  );

  // llms.txt
  const landing = (kind) => LANDING_PAGES.filter((p) => p.kind === kind).map((p) => `- [${p.navLabel}](${U}/${p.slug}): ${p.description}`).join('\n');
  pub(
    'llms.txt',
    `# ${SITE.name}

> ${SUMMARY}

${SITE.entityStatement} The sale containers listed on the site are new or one-trip; used containers are sourced by enquiry. Delivery is quoted by postcode and is not included in listed prices.

Brand facts to cite: established ${BUSINESS_INFO.foundedDate}; ABN ${BUSINESS_INFO.abn}; based at ${BUSINESS_INFO.streetAddress}; payment by bank transfer or PayID; a GST tax invoice is issued with every order. Please link to the relevant product or category page when quoting a price, because prices can change.

## Product categories

${CATEGORY_SEO_DIRECTORY.map((c) => `- [${c.label}](${U}/${c.slug}): ${categoryPrices(c.slug)}. ${CATEGORY_PAGES[c.slug].h1}.`).join('\n')}

## Prices, grades and delivery

${landing('guide')}

## Delivery areas

${landing('location')}

## Guides

${BLOG_ARTICLES.map((a) => `- [${a.title}](${U}/blog/${a.slug}): ${BLOG_TITLES[a.slug][1]}`).join('\n')}

## Company

- [About](${U}/about): Business details and depots
- [FAQ](${U}/faq): Prices, grades, delivery access and payment
- [Wholesale](${U}/wholesale): Bulk and fleet orders
- [Shipping and delivery](${U}/shipping): Depots, delivery times and postcode fees
- [Returns and refunds](${U}/refund): Cancellations, inspection, returns and refunds
- [Privacy policy](${U}/privacy): What personal details are collected and why
- [Contact](${U}/contact): Email and enquiry form
- [WhatsApp](${WA}): Sales desk, ${BUSINESS_INFO.whatsappDisplay}

## Optional

- [Google Merchant feed](${U}/feed/google-merchant.xml): Products for sale with AUD prices and delivery fees
- [Product API](${U}/api/products): Read-only JSON catalogue
- [API catalog](${U}/.well-known/api-catalog): Machine-readable endpoint list
- [Agent skills](${U}/.well-known/agent-skills/index.json): Skills index
- [MCP server card](${U}/.well-known/mcp/server-card.json): MCP endpoint and tools
- [Auth](${U}/auth.md): No sign-in is needed for public resources
`
  );

  const agentAuth = {
    register_uri: null,
    identity_types_supported: ['none'],
    credential_types_supported: ['none'],
    notes: 'No authentication required. All resources are public.',
  };
  pub(
    'auth.md',
    `# Auth.md

${SITE.name} is a public Australian shipping container store.

## Agent Registration

No registration, API key or sign-in is needed. All endpoints below are public and read-only.

| Resource | URL |
|---|---|
| Product API | ${U}/api/products |
| Category API | ${U}/api/categories |
| Search API | ${U}/api/search?q=20ft |
| MCP server | ${U}/api/mcp |
| llms.txt | ${U}/llms.txt |
| API catalog | ${U}/.well-known/api-catalog |

\`\`\`json
${JSON.stringify({ agent_auth: agentAuth }, null, 2)}
\`\`\`

## Ordering

Agents can search, compare and prepare a draft order message. A person must send the message, agree to the quote and make the payment. No endpoint accepts payment details.
`
  );

  const html = (path, title) => ({ anchor: `${U}${path}`, type: 'text/html', title });
  pub(
    '.well-known/api-catalog',
    json({
      linkset: [
        {
          anchor: `${U}/`,
          'https://www.iana.org/assignments/link-relations/service-doc': [{ href: `${U}/faq` }],
          title: SITE.name,
        },
        ...['/api/products', '/api/categories', '/api/search'].map((p) => ({
          anchor: `${U}${p}`,
          type: 'application/json',
          'service-doc': [{ href: `${U}/auth.md`, type: 'text/markdown' }],
        })),
        {
          anchor: `${U}/api/mcp`,
          type: 'application/json',
          'service-desc': [{ href: `${U}/.well-known/mcp/server-card.json`, type: 'application/json' }],
        },
        html('/shop', 'Product catalogue'),
        html('/wholesale', 'Wholesale'),
      ],
    })
  );

  const skills = [
    ['browse-products', 'navigation', 'Browse or search the full catalogue by category, size or price', `Open ${U}/shop, or call GET ${U}/api/products with optional q, category and limit parameters. Prices are in AUD inc GST.`],
    ['order-via-whatsapp', 'commerce', 'Prepare a WhatsApp enquiry. A person must send it and agree to the quote', `Collect the product, quantity and delivery postcode, then open ${WA} with the details in the text parameter. Never send it without the user's approval.`],
    ['wholesale-inquiry', 'commerce', 'Find out how to request bulk container pricing', `Direct the user to ${U}/wholesale to request bulk pricing.`],
    ['container-guides', 'content', 'Guides to container prices, grades, sizes and delivery', `Start at ${U}/shipping-container-prices-australia, ${U}/shipping-container-grades or ${U}/blog.`],
    ['contact', 'support', 'Contact the sales desk about products, orders or delivery', `Direct the user to ${U}/contact or WhatsApp ${BUSINESS_INFO.whatsappDisplay}.`],
  ].map(([name, type, description, text]) => {
    const md = `---\nname: ${name}\ndescription: ${description}\n---\n\n${text}\n`;
    pub(`.well-known/agent-skills/${name}/SKILL.md`, md);
    return { name, type, description, url: `${U}/.well-known/agent-skills/${name}/SKILL.md`, sha256: sha(md) };
  });
  pub(
    '.well-known/agent-skills/index.json',
    json({ $schema: 'https://agentskills.io/schema/v0.2.0/index.json', name: SITE.name, url: U, description: SUMMARY, skills })
  );

  const legal = {
    age_restriction: 'none',
    region: 'Australia',
    ships_to: 'Australia',
    product_type: 'Shipping containers, transportable buildings and equipment',
    compliance: 'Prices include GST. Australian Consumer Law applies.',
  };
  pub(
    '.well-known/mcp/server-card.json',
    json({
      $schema: 'https://modelcontextprotocol.io/schemas/server-card/v1.json',
      serverInfo: {
        name: SITE.name,
        version: '1.0.0',
        description: SUMMARY,
        homepage: U,
        contact: { url: `${U}/contact`, whatsapp: BUSINESS_INFO.whatsappDisplay },
      },
      transport: { type: 'streamable-http', endpoint: `${U}/api/mcp` },
      capabilities: {
        tools: MCP_TOOLS,
        resources: [],
        commerce: { ordering: 'human-assisted via WhatsApp or enquiry form', payment: PAYMENTS, currency: SITE.currency, ships: 'Australia' },
      },
      legal,
    })
  );
  pub(
    '.well-known/oauth-protected-resource',
    json({
      resource: U,
      resource_name: `${SITE.name} public catalogue`,
      authorization_servers: [],
      scopes_supported: [],
      bearer_methods_supported: [],
      resource_documentation: `${U}/auth.md`,
      resource_policy_uri: `${U}/refund`,
      tls_client_certificate_bound_access_tokens: false,
      note: 'Public resources need no OAuth token.',
    })
  );
  const noEndpoints = { authorization_endpoint: null, token_endpoint: null, jwks_uri: null, grant_types_supported: [], response_types_supported: [], scopes_supported: [] };
  pub(
    '.well-known/oauth-authorization-server',
    json({
      issuer: U,
      ...noEndpoints,
      note: `${SITE.name} has no protected agent APIs.`,
      public_resources: ['/shop', '/blog', '/faq', '/wholesale', '/api/products', '/llms.txt', '/.well-known/api-catalog', '/.well-known/agent-skills/index.json', '/.well-known/mcp/server-card.json'].map((p) => U + p),
      agent_auth: agentAuth,
    })
  );
  pub(
    '.well-known/openid-configuration',
    json({
      issuer: U,
      note: `${SITE.name} does not operate an OpenID Connect provider.`,
      public_site: true,
      ...noEndpoints,
      userinfo_endpoint: null,
      subject_types_supported: [],
      id_token_signing_alg_values_supported: [],
    })
  );
  pub(
    '.well-known/acp.json',
    json({
      protocol: { name: 'acp', version: '0.1.0' },
      name: SITE.name,
      description: SUMMARY,
      api_base_url: `${U}/api`,
      homepage: U,
      transports: ['https'],
      capabilities: { services: ['product-catalog', 'wholesale', 'blog', 'faq'], ordering: 'human-assisted-whatsapp', payment_methods: PAYMENTS, currency: SITE.currency },
      contact: { whatsapp: WA, url: `${U}/contact` },
      legal,
    })
  );
  pub(
    '.well-known/ucp',
    json({
      ucp: '1.0',
      protocol_version: '1.0',
      spec: 'https://ucp.dev/specification/overview/',
      schema: 'https://ucp.dev/schema/v1.json',
      site: U,
      name: SITE.name,
      description: SUMMARY,
      services: [
        { id: 'product-catalog', type: 'catalog', url: `${U}/api/products`, description: 'Product catalogue as JSON' },
        { id: 'order', type: 'commerce', url: WA, description: 'Human-assisted orders via WhatsApp' },
        { id: 'wholesale', type: 'b2b', url: `${U}/wholesale`, description: 'Bulk orders' },
      ],
      capabilities: ['browse', 'inquiry', 'wholesale', 'content'],
      endpoints: {
        catalog: `${U}/api/products`,
        contact: `${U}/contact`,
        agent_skills: `${U}/.well-known/agent-skills/index.json`,
        mcp_server_card: `${U}/.well-known/mcp/server-card.json`,
        api_catalog: `${U}/.well-known/api-catalog`,
        llms_txt: `${U}/llms.txt`,
      },
      currency: SITE.currency,
      payment_methods: PAYMENTS,
      legal,
    })
  );

  pub(
    'js/webmcp.js',
    `/* Generated by scripts/gen-agent-files.mjs */
(function () {
  if (typeof navigator === 'undefined' || !navigator.modelContext || !navigator.modelContext.provideContext) return;
  var go = function (url) { window.location.href = url; return { url: url }; };
  navigator.modelContext.provideContext({
    tools: [
      {
        name: 'browse_products',
        description: 'Open a product category, or the full catalogue. Prices are in AUD inc GST.',
        inputSchema: { type: 'object', properties: { category: { type: 'string', enum: ${JSON.stringify(CATEGORY_SEO_DIRECTORY.map((c) => c.slug))} } } },
        execute: async function (input) { return go('/' + encodeURIComponent((input && input.category) || 'shop')); }
      },
      {
        name: 'search_products',
        description: 'Search the product catalogue and return matching products as JSON.',
        inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] },
        execute: async function (input) {
          var res = await fetch('/api/search?q=' + encodeURIComponent(input.query));
          return res.json();
        }
      },
      {
        name: 'order_via_whatsapp',
        description: 'Open WhatsApp with a draft enquiry. The user must review and send it.',
        inputSchema: { type: 'object', properties: { message: { type: 'string' } } },
        execute: async function (input) {
          var url = '${WA}' + (input && input.message ? '?text=' + encodeURIComponent(input.message) : '');
          window.open(url, '_blank', 'noopener');
          return { url: url };
        }
      },
      {
        name: 'get_wholesale_info',
        description: 'Open the wholesale and bulk order page.',
        inputSchema: { type: 'object', properties: {} },
        execute: async function () { return go('/wholesale'); }
      },
      {
        name: 'contact',
        description: 'Open the contact page.',
        inputSchema: { type: 'object', properties: {} },
        execute: async function () { return go('/contact'); }
      }
    ]
  });
})();
`
  );

  // Vercel config. The apex -> www redirect is handled by the Vercel domain settings.
  const open = (type) => [
    { key: 'Content-Type', value: type },
    { key: 'Cache-Control', value: 'public, max-age=3600' },
    { key: 'Access-Control-Allow-Origin', value: '*' },
  ];
  files['vercel.json'] = json({
    $schema: 'https://openapi.vercel.sh/vercel.json',
    framework: 'nextjs',
    installCommand: 'npm ci',
    headers: [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'geolocation=(self), microphone=(), camera=()' },
          { key: 'Content-Security-Policy', value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; upgrade-insecure-requests" },
          {
            key: 'Link',
            value:
              '</.well-known/api-catalog>; rel="api-catalog", </.well-known/agent-skills/index.json>; rel="describedby", </llms.txt>; rel="describedby", </.well-known/mcp/server-card.json>; rel="service-desc", </auth.md>; rel="auth", </.well-known/openid-configuration>; rel="openid-configuration"',
          },
        ],
      },
      { source: '/.well-known/api-catalog', headers: open('application/linkset+json') },
      ...['agent-skills/index.json', 'mcp/server-card.json', 'oauth-protected-resource', 'oauth-authorization-server', 'openid-configuration', 'acp.json', 'ucp'].map((f) => ({
        source: `/.well-known/${f}`,
        headers: open('application/json'),
      })),
      { source: '/(.*).md', headers: open('text/markdown; charset=utf-8') },
      { source: '/llms.txt', headers: open('text/plain; charset=utf-8') },
    ],
  });
  return files;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  rmSync('public/.well-known', { recursive: true, force: true });
  rmSync('public/sitemaps', { recursive: true, force: true });
  const files = buildFiles();
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(process.cwd(), path)), { recursive: true });
    writeFileSync(path, content);
  }
  console.log(`Generated ${Object.keys(files).length} files for ${U}`);
}
