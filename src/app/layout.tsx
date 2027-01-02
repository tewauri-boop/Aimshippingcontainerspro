import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SITE } from '../config/site';
import '../index.css';

/** Codes from site.js (Merchant Center) and the environment (Search Console). Both are emitted when set. */
const GOOGLE_SITE_VERIFICATION = [
  ...new Set(
    [
      SITE.gmcVerificationCode,
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || process.env.GOOGLE_SITE_VERIFICATION || '',
    ]
      .map((code) => code.trim())
      .filter(Boolean)
  ),
];

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

/** Titles, descriptions, canonicals and schema are set per page in [[...slug]]/page.tsx. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  ...(GOOGLE_SITE_VERIFICATION.length ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
  other: { 'geo.region': 'AU' },
};

const FAVICON_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230B0F17'/%3E%3Crect x='5' y='8' width='22' height='16' rx='1.5' fill='none' stroke='%23D4AF37' stroke-width='2'/%3E%3Cpath d='M10 8v16M16 8v16M22 8v16' stroke='%23F3DE9D' stroke-width='1.8'/%3E%3C/svg%3E";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="icon" type="image/svg+xml" href={FAVICON_DATA_URI} />
        <link rel="apple-touch-icon" href={SITE.logo} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;0,900;1,600;1,700;1,800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script src="/js/webmcp.js" defer />
      </head>
      <body className="bg-[#F7F5F0] text-[#111827] antialiased selection:bg-[#0B0F17] selection:text-[#E5C158]">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
