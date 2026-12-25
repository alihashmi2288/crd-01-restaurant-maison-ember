'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import HeroSection from '@/components/home/HeroSection';
import BestsellersSection from '@/components/home/BestsellersSection';
import HomeFoodCarouselSection from '@/components/home/HomeFoodCarouselSection';

const QualityCommitmentSection = dynamic(() => import('@/components/home/QualityCommitmentSection'));
const CustomerReviewsSection = dynamic(() => import('@/components/home/CustomerReviewsSection'));
const VisitTruckSection = dynamic(() => import('@/components/home/VisitTruckSection'));
const ConnectSection = dynamic(() => import('@/components/home/ConnectSection'));

const HomePage = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative bg-[#F6F1EA]">
      {/* Subtle Back to Top Button (positioned cleanly above the corner agency badge) */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: isScrolled ? 1 : 0,
          y: isScrolled ? 0 : 12,
          pointerEvents: isScrolled ? 'auto' : 'none',
        }}
        transition={{ duration: 0.25 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-16 right-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D9CE] bg-[#FFFDF9]/95 text-[#1F1A17] shadow-md backdrop-blur-sm transition-colors hover:border-[#B86A35] hover:text-[#B86A35]"
        aria-label="Back to top"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>

      <HeroSection />
      <HomeFoodCarouselSection />
      <BestsellersSection />
      <QualityCommitmentSection />
      <CustomerReviewsSection />
      <VisitTruckSection />
      <ConnectSection />
    </div>
  );
};

export default HomePage;
