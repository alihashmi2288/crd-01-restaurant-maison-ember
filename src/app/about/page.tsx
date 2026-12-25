'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, Leaf, Sparkles, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

const pillars = [
  {
    icon: Flame,
    title: 'Live-Fire Craft',
    description:
      'We cook over seasoned Texas white oak and post-oak embers, balancing gentle smoke with crisp caramelization.',
  },
  {
    icon: Leaf,
    title: 'Seasonal Sourcing',
    description:
      'Vegetables, grains, and heritage poultry arrive daily from trusted Central Texas growers and ranchers.',
  },
  {
    icon: Sparkles,
    title: 'House-Ground Spices',
    description:
      'Whole aromatics are dry-roasted each afternoon and stone-milled to order so every dish carries bright, layered warmth.',
  },
];

const galleryImages = [
  { src: '/Truck/truck-1.jpg', alt: 'Evening service atmosphere at Maison Ember' },
  { src: '/Truck/truck-2.jpg', alt: 'Kitchen preparation before dinner service' },
  { src: '/Truck/truck-3.jpg', alt: 'Hearth-cooked dishes ready for the pass' },
  { src: '/Truck/truck-4.jpg', alt: 'Signature plates arranged for sharing' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F6F1EA]">
      {/* Hero */}
      <section className="relative min-h-[62vh] flex items-end bg-[#1A1614] overflow-hidden pb-16 pt-32">
        <img
          src="/Truck/truck-1.jpg"
          alt="Maison Ember kitchen and evening dining"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(26,22,20,0.55) 0%, rgba(26,22,20,0.88) 100%)',
          }}
        />
        <div className="container relative z-10 mx-auto px-5 md:px-8 max-w-5xl">
          <p className="ember-eyebrow text-[#D49A6A] mb-4">Our Story</p>
          <h1 className="font-display text-4xl md:text-6xl font-medium text-[#F4EFE8] leading-[1.08] max-w-3xl">
            Built Around Fire, Patience, &amp;{' '}
            <span className="italic font-normal text-[#D49A6A]">Austin Hospitality</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg text-[#E7DED3] leading-relaxed">
            A neighborhood dining room on South Congress dedicated to seasonal plates, hand-ground spice craft, and unhurried evenings.
          </p>
        </div>
      </section>

      {/* Narrative Split */}
      <section className="py-20 md:py-28 border-b border-[#E2D9CE]">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="ember-eyebrow text-[#B86A35]">The Beginning</p>
            <h2 className="font-display text-3xl md:text-4xl font-medium text-[#1F1A17]">
              From heirloom spice tins to a custom white-oak hearth.
            </h2>
            <p className="text-[#635851] leading-relaxed">
              Founded by <strong className="text-[#1F1A17] font-semibold">Chef Claire Laurent</strong> and{' '}
              <strong className="text-[#1F1A17] font-semibold">Culinary Director Tomas Navarro</strong>,{' '}
              {siteConfig.businessName} began as a series of intimate supper-club dinners celebrating wood-fired cooking and slow-layered regional spices.
            </p>
            <p className="text-[#635851] leading-relaxed">
              Today, our forty-two-seat dining room pairs the immediacy of an open hearth with the calm rhythm of a European bistro. Every service is intentionally paced so guests can linger over warm bread, bright herbs, and cellar pours.
            </p>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#E2D9CE] aspect-[4/3]">
              <img
                src="/Menu_Images/chicken-dum-biryani.jpg"
                alt="Signature clay-sealed dish from the Maison Ember hearth"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="py-20 md:py-24 bg-[#FFFDF9] border-b border-[#E2D9CE]">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="ember-eyebrow text-[#B86A35] mb-3">Philosophy</p>
            <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1F1A17]">
              Three Kitchen Principles
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-sm border border-[#E2D9CE] bg-[#F6F1EA] p-8"
                >
                  <Icon className="h-6 w-6 text-[#B86A35] mb-5" strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="font-display text-2xl font-medium text-[#1F1A17] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#635851] leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="ember-eyebrow text-[#B86A35] mb-2">Inside the Room</p>
              <h2 className="font-display text-3xl md:text-4xl font-medium text-[#1F1A17]">
                From Dusk to Last Pour
              </h2>
            </div>
            <Link href="/#connect" className="ember-btn-primary">
              <span>Reserve a Table</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {galleryImages.map((img) => (
              <div
                key={img.src}
                className="overflow-hidden rounded-sm border border-[#E2D9CE] aspect-[4/3] bg-[#EFE8DD]"
              >
                <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
