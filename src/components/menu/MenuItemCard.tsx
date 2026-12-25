'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { ImageIcon, Leaf, Flame, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuItem } from '@/types/menu';

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const [imageError, setImageError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const imageUrl = item.menu_img
    ? item.menu_img.replace(/([^:]\/)\/+/, '$1')
    : '/placeholder.svg';

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  return (
    <>
      <article
        className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#E2D9CE] bg-[#FFFDF9] transition-all duration-250 hover:border-[#B86A35]/60 hover:shadow-[0_10px_28px_-14px_rgba(26,22,20,0.16)] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86A35]"
        onClick={() => setIsModalOpen(true)}
        role="button"
        aria-label={`View details for ${item.name}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsModalOpen(true);
          }
        }}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DD]">
          {imageError ? (
            <div className="flex h-full w-full items-center justify-center text-[#635851]">
              <ImageIcon className="h-8 w-8 opacity-50" aria-hidden="true" />
            </div>
          ) : (
            <img
              src={imageUrl}
              alt={item.name}
              loading="lazy"
              onError={handleImageError}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <h3 className="font-display text-xl font-medium text-[#1F1A17] group-hover:text-[#9C5628] transition-colors">
              {item.name}
            </h3>
            <span className="font-sans text-sm font-semibold text-[#9C5628] tabular-nums shrink-0">
              ${item.price}
            </span>
          </div>
          <p className="text-sm text-[#635851] leading-relaxed line-clamp-2 flex-1 mb-4">
            {item.description}
          </p>
          <div className="flex items-center gap-2">
            {item.isvegetarian && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#2F5E44]/25 bg-[#2F5E44]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#2F5E44]">
                <Leaf className="w-3 h-3" aria-hidden="true" />
                Veg
              </span>
            )}
            {item.isspicy && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#A33224]/25 bg-[#A33224]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#A33224]">
                <Flame className="w-3 h-3" aria-hidden="true" />
                Spiced
              </span>
            )}
            {item.sold_out && (
              <span className="ml-auto text-xs font-medium text-[#635851]">Sold Out</span>
            )}
          </div>
        </div>
      </article>

      <AnimatePresence>
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1614]/75 p-4 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`dish-title-${item.id}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-sm border border-[#E2D9CE] bg-[#FFFDF9] shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <div className="relative aspect-[4/3] md:aspect-auto bg-[#EFE8DD]">
                {imageError ? (
                  <div className="flex h-full min-h-[240px] items-center justify-center text-[#635851]">
                    <ImageIcon className="h-12 w-12 opacity-40" aria-hidden="true" />
                  </div>
                ) : (
                  <img
                    src={imageUrl}
                    alt={item.name}
                    className="h-full w-full object-cover"
                    onError={handleImageError}
                  />
                )}
              </div>

              <div className="flex flex-col justify-between p-7">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="ember-eyebrow text-[#B86A35] mb-1.5">{item.category}</p>
                      <h2
                        id={`dish-title-${item.id}`}
                        className="font-display text-3xl font-medium text-[#1F1A17]"
                      >
                        {item.name}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      aria-label="Close dish details"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2D9CE] text-[#1F1A17] hover:border-[#B86A35] hover:text-[#B86A35] transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <p className="font-sans text-lg font-semibold text-[#9C5628] tabular-nums mb-4">
                    ${item.price}
                  </p>
                  <p className="text-sm text-[#635851] leading-relaxed mb-5">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.isvegetarian && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#2F5E44]/10 px-3 py-1 text-xs font-semibold text-[#2F5E44]">
                        <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                        Vegetarian
                      </span>
                    )}
                    {item.isspicy && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#A33224]/10 px-3 py-1 text-xs font-semibold text-[#A33224]">
                        <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                        Hearth-Spiced
                      </span>
                    )}
                  </div>
                </div>

                <Link
                  href="/#connect"
                  onClick={() => setIsModalOpen(false)}
                  className="ember-btn-primary w-full"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
