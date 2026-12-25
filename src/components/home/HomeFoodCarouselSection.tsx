'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const media = [
  { type: 'image', src: '/HomeCarousel/IMG-20250610-WA0008.jpg', alt: 'Hearth-roasted plates at Maison Ember' },
  { type: 'image', src: '/HomeCarousel/IMG-20250610-WA0023.jpg', alt: 'Seasonal spiced small plates prepared to order' },
  { type: 'image', src: '/HomeCarousel/IMG-20250609-WA0005.jpg', alt: 'Fresh herbs and charred aromatics from the kitchen' },
  { type: 'image', src: '/HomeCarousel/IMG-20250609-WA0007.jpg', alt: 'Evening dining service table spread' },
  { type: 'image', src: '/HomeCarousel/IMG-20250603-WA0007.jpg', alt: 'Signature dish finished with toasted spices' },
];

export default function HomeFoodCarouselSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % media.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => setCurrent((prev) => (prev - 1 + media.length) % media.length);
  const handleNext = () => setCurrent((prev) => (prev + 1) % media.length);

  return (
    <section id="hearth" className="py-20 md:py-28 bg-[#F6F1EA] border-b border-[#E2D9CE]">
      <div className="container mx-auto px-5 md:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E2D9CE] bg-[#EFE8DD]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={media[current].src}
                  src={media[current].src}
                  alt={media[current].alt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Minimal Hairline Controls */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous dish photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4EFE8]/35 bg-[#1A1614]/75 text-[#F4EFE8] backdrop-blur-sm transition-colors hover:border-[#D49A6A] hover:text-[#D49A6A]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next dish photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4EFE8]/35 bg-[#1A1614]/75 text-[#F4EFE8] backdrop-blur-sm transition-colors hover:border-[#D49A6A] hover:text-[#D49A6A]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Copy Column */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="ember-eyebrow text-[#B86A35] mb-4">From the Hearth</p>
            <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1F1A17] leading-[1.12] mb-6">
              Slow fire, seasonal harvest,{' '}
              <span className="italic font-normal text-[#9C5628]">quiet craft.</span>
            </h2>
            <p className="text-[#635851] text-base md:text-lg leading-relaxed mb-5 max-w-prose">
              Every evening begins before dusk at the white-oak hearth. Whole spices are toasted over fading coals, stone-ground in small batches, and layered over pasture-raised meats and Hill Country produce.
            </p>
            <p className="text-[#635851] text-base leading-relaxed mb-8 max-w-prose">
              At <strong className="font-semibold text-[#1F1A17]">Maison Ember</strong>, the menu shifts with what arrives fresh from local farms, paired with cellar wines and zero-proof botanical infusions.
            </p>

            <div className="flex flex-wrap items-center gap-6 border-t border-[#E2D9CE] pt-6">
              <div>
                <p className="font-display text-3xl font-medium text-[#1F1A17] tabular-nums">750°F</p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#635851] mt-1">White-Oak Hearth</p>
              </div>
              <div className="h-10 w-px bg-[#E2D9CE]" aria-hidden="true" />
              <div>
                <p className="font-display text-3xl font-medium text-[#1F1A17] tabular-nums">42</p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#635851] mt-1">Dining Room Seats</p>
              </div>
              <div className="h-10 w-px bg-[#E2D9CE]" aria-hidden="true" />
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B86A35] hover:text-[#9C5628] transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
