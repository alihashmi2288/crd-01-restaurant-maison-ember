import './globals.css';
import type { Metadata, Viewport } from 'next';
import { plusJakartaSans, cormorantGaramond } from './fonts';
import LayoutClientWrapper from '@/components/LayoutClientWrapper';
import { SITE_URL, siteConfig } from '@/config/site';
import { getStructuredDataGraph } from '@/config/structuredData';

const structuredDataGraph = getStructuredDataGraph();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: siteConfig.themeColor,
};

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.businessName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.businessName }],
  creator: 'Creative Realm Designs',
  publisher: siteConfig.businessName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  category: 'restaurant',
  openGraph: {
    title: `${siteConfig.businessName} | ${siteConfig.titleSuffix}`,
    description: siteConfig.description,
    url: SITE_URL,
    siteName: siteConfig.businessName,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: `${SITE_URL}/Truck/truck-4.jpg`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.businessName} — ${siteConfig.tagline}`,
      },
      {
        url: `${SITE_URL}/Food/foodtable.webp`,
        width: 1200,
        height: 630,
        alt: `Seasonal table at ${siteConfig.businessName}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.businessName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [`${SITE_URL}/Truck/truck-4.jpg`],
    creator: siteConfig.twitterCreator,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': siteConfig.geoRegionMeta,
    'geo.placename': siteConfig.geoPlacename,
    'geo.position': `${siteConfig.latitude};${siteConfig.longitude}`,
    ICBM: `${siteConfig.latitude}, ${siteConfig.longitude}`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${cormorantGaramond.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" title="LLM context" href="/llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
      </head>
      <body className="bg-[#F6F1EA] text-[#1F1A17] font-sans">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <LayoutClientWrapper>
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
        </LayoutClientWrapper>
      </body>
    </html>
  );
}
