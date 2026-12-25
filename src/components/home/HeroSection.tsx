'use client';

import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

const HeroSection = () => {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#1A1614]">
      {/* Background Photography */}
      <motion.div
        className="absolute inset-0 z-0 will-change-transform"
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <img
          src="/Food/foodtable.webp"
          alt="Wood-fired dishes prepared fresh at Maison Ember in Austin"
          className="h-full w-full object-cover object-center"
        />
        {/* Warm espresso editorial scrim for WCAG contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(26,22,20,0.68) 0%, rgba(26,22,20,0.52) 45%, rgba(26,22,20,0.82) 100%)',
          }}
        />
      </motion.div>

      {/* Main Content */}
      <div className="container relative z-10 mx-auto max-w-4xl px-5 sm:px-8 pt-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="ember-eyebrow text-[#D49A6A] mb-6"
        >
          South Congress · Austin, Texas
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
          className="font-display text-[clamp(2.85rem,6.5vw,5.4rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[#F4EFE8]"
        >
          Wood-Fired Dining &amp;{' '}
          <span className="italic font-normal text-[#D49A6A]">Seasonal</span> Kitchen
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
          className="mx-auto mt-6 max-w-xl text-base md:text-lg leading-relaxed text-[#E7DED3]"
        >
          Live white-oak embers, hand-ground spices, and peak Texas harvest plates served nightly in an intimate candlelit room.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: EASE }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/#connect" className="ember-btn-primary w-full sm:w-auto">
            <span>Reserve a Table</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/menu" className="ember-btn-outline-light w-full sm:w-auto">
            Explore Seasonal Menu
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#F4EFE8]/20 pt-5 text-xs tracking-[0.14em] uppercase text-[#C2B7AC]"
        >
          <span>Tue – Sun · 5:00 PM – 10:30 PM</span>
          <span className="hidden sm:inline text-[#D49A6A]" aria-hidden="true">•</span>
          <span>1408 South Congress Ave</span>
          <span className="hidden sm:inline text-[#D49A6A]" aria-hidden="true">•</span>
          <span>Private Dining Available</span>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <a
        href="#hearth"
        aria-label="Scroll to hearth story"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-[#F4EFE8]/65 hover:text-[#D49A6A] transition-colors"
      >
        <ChevronDown size={24} strokeWidth={1.5} />
      </a>
    </section>
  );
};

export default HeroSection;
