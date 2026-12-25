'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    quote:
      'Every course arrives carrying the quiet perfume of white oak. The ember-smoked biryani and cultured butter chicken alone make this our favorite evening room in Austin.',
    author: 'Elena M.',
    source: 'Dining Guide · South Congress',
  },
  {
    quote:
      'Unhurried pacing, candlelit warmth, and a sommelier who actually listens. Our anniversary dinner at the hearth counter felt effortlessly personal from start to finish.',
    author: 'David & Priya K.',
    source: 'Verified Guest',
  },
  {
    quote:
      'Hosted a fourteen-guest executive dinner in the private room. The seasonal tasting progression, crisp samosa first course, and botanical pairings left every client talking.',
    author: 'Marcus T.',
    source: 'Private Dining Host',
  },
];

const CustomerReviewsSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#F6F1EA] border-b border-[#E2D9CE]">
      <div className="container mx-auto px-5 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="ember-eyebrow text-[#B86A35] mb-3">Press &amp; Guests</p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1F1A17] mb-4">
            Words from the Table
          </h2>
          <p className="text-[#635851] text-base">
            Rated <strong className="font-semibold text-[#1F1A17] tabular-nums">4.9 / 5</strong> across 428 verified guest evenings.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {reviews.map((review, idx) => (
            <motion.blockquote
              key={review.author}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-sm border border-[#E2D9CE] bg-[#FFFDF9] p-8"
            >
              <div>
                <div className="flex items-center gap-1 mb-5 text-[#B86A35]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star key={starIdx} size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  ))}
                </div>
                <p className="font-display text-xl italic leading-relaxed text-[#1F1A17]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-7 border-t border-[#E2D9CE] pt-4">
                <p className="text-sm font-semibold text-[#1F1A17]">{review.author}</p>
                <p className="text-xs text-[#635851] mt-0.5">{review.source}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviewsSection;
