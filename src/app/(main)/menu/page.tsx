import { Suspense } from 'react';
import { Metadata } from 'next';
import { SITE_URL, siteConfig } from '@/config/site';
import MenuHeader from '@/components/menu/MenuHeader';
import MenuCategories from '@/components/menu/MenuCategories';
import MenuNotes from '@/components/menu/MenuNotes';
import MenuClient from './MenuClient';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export const metadata: Metadata = {
  title: 'Seasonal Menu',
  description: `Explore the wood-fired seasonal menu at ${siteConfig.businessName} in Austin, TX.`,
  keywords: [...siteConfig.keywords, 'seasonal menu', 'dinner menu'],
  openGraph: {
    title: `Seasonal Menu | ${siteConfig.businessName}`,
    description: siteConfig.description,
    images: [
      {
        url: `${SITE_URL}/Food/foodtable.webp`,
        width: 1200,
        height: 630,
        alt: `Seasonal Menu — ${siteConfig.businessName}`,
      },
    ],
  },
  alternates: {
    canonical: '/menu',
  },
};

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-[#F6F1EA]">
      <MenuHeader />
      <MenuCategories />
      <div className="container mx-auto px-5 md:px-8 py-12">
        <Suspense fallback={<LoadingSpinner />}>
          <MenuClient />
        </Suspense>
      </div>
      <MenuNotes />
    </div>
  );
}
