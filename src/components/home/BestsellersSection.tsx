'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import BestsellerCard from '@/components/BestsellerCard';

const signatureDishes = [
  {
    title: 'Ember-Smoked Chicken Biryani',
    description: 'Aged saffron basmati sealed in clay with charred heritage chicken, crispy shallots, and minted yogurt.',
    price: '$26',
    imageSrc: '/Menu_Images/chicken-dum-biryani.jpg',
    category: 'Hearth Mains',
    isSpicy: true,
  },
  {
    title: 'Copper-Pot Butter Chicken',
    description: 'Fire-roasted chicken simmered in smoky heirloom tomato cream, cultured butter, and toasted fenugreek.',
    price: '$28',
    imageSrc: '/Menu_Images/butter-chicken.jpg',
    category: 'Signature Curries',
  },
  {
    title: 'Crisp Heirloom Samosa Trio',
    description: 'Flaky hand-crimped pastry filled with roasted potato, sweet pea, charred cumin, and tamarind glaze.',
    price: '$14',
    imageSrc: '/Menu_Images/aloo-samosa.jpeg',
    category: 'First Courses',
    isVegetarian: true,
  },
];

const BestsellersSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FFFDF9] border-b border-[#E2D9CE]">
      <div className="container mx-auto px-5 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <p className="ember-eyebrow text-[#B86A35] mb-3">Autumn Selections</p>
            <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1F1A17]">
              Signature Dishes
            </h2>
          </div>
          <p className="text-[#635851] max-w-md text-base leading-relaxed">
            Guest favorites pulled straight from the live-fire kitchen — crafted to share across the table.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {signatureDishes.map((dish, idx) => (
            <motion.div
              key={dish.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <BestsellerCard {...dish} />
            </motion.div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link href="/menu" className="ember-btn-outline-dark">
            <span>View Full Seasonal Menu</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestsellersSection;
