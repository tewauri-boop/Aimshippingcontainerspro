import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../index.css';
import { SITE_URL } from '../utils/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

const BUSINESS = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  '@id': `${SITE_URL}/#business`,
  name: 'AIM Shipping Containers Pro',
  url: SITE_URL,
  image: `${SITE_URL}/assets/aistudio/20ft1_933b04b0.jpeg`,
  taxID: '52 861 734 813',
  email: 'aimshippingcontainerproau@gmail.com',
  telephone: '+61401667279',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '8 Neil Ct',
    addressLocality: 'Tootgarook',
    addressRegion: 'VIC',
    postalCode: '3941',
    addressCountry: 'AU',
  },
  areaServed: { '@type': 'Country', name: 'Australia' },
  currenciesAccepted: 'AUD',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS) }} />
        {children}
      </body>
    </html>
  );
}
