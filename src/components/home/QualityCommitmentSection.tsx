'use client';

import Link from 'next/link';
import { Calendar, Users, Wine, ChefHat, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const offerings = [
  {
    icon: Calendar,
    title: 'Private Dining Room',
    description:
      'Candlelit seating for up to 24 guests beneath timber beams with bespoke multi-course hearth menus.',
  },
  {
    icon: Users,
    title: 'Executive Gatherings',
    description:
      'Discreet hospitality, curated AV readiness, and seamless pacing for client dinners and leadership offsites.',
  },
  {
    icon: Wine,
    title: 'Cellar Pairings',
    description:
      'Sommelier-selected old-world vintages and house-infused botanical zero-proof flights tailored to every course.',
  },
  {
    icon: ChefHat,
    title: "Chef's Tasting Table",
    description:
      'An eight-course seasonal progression served fireside with direct notes from our culinary team.',
  },
];

const QualityCommitmentSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#EFE8DD] border-b border-[#E2D9CE]">
      <div className="container mx-auto px-5 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="ember-eyebrow text-[#B86A35] mb-3">Gather Around the Fire</p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1F1A17] mb-4">
            Private Dining &amp; Events
          </h2>
          <p className="text-[#635851] text-base md:text-lg leading-relaxed">
            Host intimate celebrations, milestone evenings, and bespoke buyouts shaped around seasonal menus and warm, attentive service.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offerings.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col rounded-sm border border-[#E2D9CE] bg-[#FFFDF9] p-7 transition-colors hover:border-[#B86A35]/50"
              >
                <Icon className="h-6 w-6 text-[#B86A35] mb-5" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="font-display text-2xl font-medium text-[#1F1A17] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#635851] leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link href="/catering" className="ember-btn-primary">
            <span>Inquire About Private Dining</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default QualityCommitmentSection;
