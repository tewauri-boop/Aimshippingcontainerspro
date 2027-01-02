'use client';

import { ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import { adsConfigured, OPEN_CONSENT_EVENT } from '../lib/ads';
import type { PageRoute } from '../types';
import { buildMailtoUrl } from '../utils/orders';
import { EmailText } from './EmailText';
import { RouteLink } from './RouteLink';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
      <h2 className="font-display font-bold text-lg text-[#0f172a]">{title}</h2>
      {children}
    </article>
  );
}

const list = 'list-disc pl-5 space-y-1.5';

/** Describes what the code does. Update it whenever a form, tracker or outside service is added or removed. */
export function PrivacyPolicyView({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const email = (
    <a href={buildMailtoUrl('Privacy request')} className="font-bold text-[#0f172a] underline">
      <EmailText />
    </a>
  );
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-5">
      <div className="space-y-4 border-b border-slate-200 pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#ea580c] uppercase tracking-[0.16em]">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>Your details</span>
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0f172a]">Privacy Policy</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          This policy explains how {BUSINESS_INFO.brandName} (ABN {BUSINESS_INFO.abn}) collects, uses and shares
          personal details through this website. Last updated 2 January 2027.
        </p>
      </div>

      <Section title="1. What We Collect">
        <ul className={list}>
          <li>
            <strong>Orders:</strong> your name, email, phone number, delivery address, postcode, site access notes and
            what you ordered.
          </li>
          <li>
            <strong>Quotes and messages:</strong> your name, email, phone number, postcode, company name if you give
            one, and your message.
          </li>
          <li>
            <strong>Account (optional):</strong> if you sign in with Google, we receive your name, email address and
            profile picture. We never see your Google password. You can order without an account.
          </li>
          <li>
            <strong>Technical records:</strong> our hosting provider logs basic request details, such as your IP address
            and browser, to run and protect the site.
          </li>
        </ul>
        <p>We do not take card details on this website.</p>
      </Section>

      <Section title="2. How We Use It">
        <ul className={list}>
          <li>To answer you, prepare quotes and tax invoices, and deliver your order</li>
          <li>To show your orders and quotes in your account, if you have one</li>
          <li>To handle returns, refunds and warranty claims</li>
          <li>To meet tax and other legal duties, and to prevent fraud or misuse of the site</li>
        </ul>
        <p>We do not sell your personal details.</p>
      </Section>

      <Section title="3. Who We Share It With">
        <ul className={list}>
          <li>
            <strong>Depots and transport operators:</strong> the name, phone number, address and site notes needed to
            deliver your order
          </li>
          <li>
            <strong>Google:</strong> sign-in, the database that stores accounts and orders, the email service that sends
            website forms, maps and fonts
          </li>
          <li>
            <strong>Vercel:</strong> website hosting
          </li>
          <li>
            <strong>Zoho:</strong> our email inbox
          </li>
          <li>
            <strong>WhatsApp:</strong> only if you choose to message us there
          </li>
          <li>Government bodies, where the law requires it</li>
        </ul>
        <p>Some of these companies store or process information outside Australia, including in the United States.</p>
      </Section>

      <Section title="4. Cookies and Browser Storage">
        <ul className={list}>
          <li>
            <strong>Needed for the site:</strong> your browser stores your cart, your cookie choice and, if you sign in,
            your login session.
          </li>
          <li>
            <strong>Maps:</strong> pages with a Google map load content from Google, which may set its own cookies. If
            you press the location button, your browser asks first. Your location is used to show directions in Google
            Maps, and we do not save it.
          </li>
          <li>
            <strong>Advertising:</strong> Google Ads and Analytics cookies load only if we have them switched on and you
            press Accept. They tell us which ads lead to carts and orders. We send Google the products, order value and
            order number, never your name, email, phone number or address.
          </li>
        </ul>
        {adsConfigured && (
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
            className="px-5 py-2.5 rounded-lg bg-[#0f172a] text-white text-sm font-bold"
          >
            Change My Cookie Choice
          </button>
        )}
      </Section>

      <Section title="5. Storage and Security">
        <p>
          The website uses an encrypted (HTTPS) connection. Saved orders and quotes can be read only by the account that
          made them and by our staff. Anyone you give an order&apos;s private tracking key to can see that order&apos;s
          status, items and totals, but not your name, contact details or address. No system is perfectly secure, so please do not send bank passwords or card numbers
          in a message.
        </p>
        <p>
          We keep order and invoice records for as long as Australian tax law requires, which is generally five years. We
          keep other messages only as long as we need them.
        </p>
      </Section>

      <Section title="6. Seeing, Correcting or Deleting Your Details">
        <p>
          Email {email} to ask for a copy of your details, correct them or have them deleted. We may need to confirm who
          you are first. We cannot delete records the law requires us to keep.
        </p>
      </Section>

      <Section title="7. Questions and Complaints">
        <p>
          Email {email}, call{' '}
          <a href={`tel:+${BUSINESS_INFO.whatsappDigits}`} className="font-bold underline">
            {BUSINESS_INFO.whatsappDisplay}
          </a>{' '}
          or write to {BUSINESS_INFO.streetAddress}. If you are not happy with our answer, you can contact the{' '}
          <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer" className="font-bold underline">
            Office of the Australian Information Commissioner
          </a>
          .
        </p>
      </Section>

      <Section title="8. Changes to This Policy">
        <p>
          We will post any change on this page with a new date. See also our{' '}
          <RouteLink route={{ name: 'shipping' }} onNavigate={() => onNavigate({ name: 'shipping' })} className="font-bold underline">
            shipping policy
          </RouteLink>{' '}
          and{' '}
          <RouteLink route={{ name: 'refund' }} onNavigate={() => onNavigate({ name: 'refund' })} className="font-bold underline">
            returns and refund policy
          </RouteLink>
          .
        </p>
      </Section>
    </section>
  );
}
