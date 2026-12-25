'use client';

import { useState, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface BestsellerCardProps {
  title: string;
  description: string;
  price: string;
  imageSrc: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  category?: string;
}

export default function BestsellerCard({
  title,
  description,
  price,
  imageSrc,
  isVegetarian = false,
  isSpicy = false,
  category = '',
}: BestsellerCardProps) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);

  const handleCardClick = useCallback(() => {
    router.push('/menu');
  }, [router]);

  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#E2D9CE] bg-[#F6F1EA] transition-all duration-300 hover:border-[#B86A35]/60 hover:shadow-[0_14px_32px_-14px_rgba(26,22,20,0.16)] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86A35]"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      aria-label={`View ${title} on the seasonal menu`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DD]">
        {imageError ? (
          <div className="flex h-full w-full items-center justify-center text-sm text-[#635851]">
            Image unavailable
          </div>
        ) : (
          <img
            src={imageSrc}
            alt={title}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        )}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {isVegetarian && (
            <span className="rounded-full bg-[#2F5E44]/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#FFFDF9]">
              Vegetarian
            </span>
          )}
          {isSpicy && (
            <span className="rounded-full bg-[#A33224]/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#FFFDF9]">
              Hearth-Spiced
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4 mb-2.5">
          <h3 className="font-display text-2xl font-medium text-[#1F1A17] group-hover:text-[#9C5628] transition-colors">
            {title}
          </h3>
          <span className="font-sans text-base font-semibold text-[#9C5628] tabular-nums shrink-0">
            {price}
          </span>
        </div>
        <p className="text-sm text-[#635851] leading-relaxed mb-5 flex-1">{description}</p>
        <div className="flex items-center justify-between border-t border-[#E2D9CE] pt-4 text-xs">
          <span className="uppercase tracking-[0.14em] text-[#635851] font-medium">
            {category || 'Seasonal'}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#1F1A17] group-hover:text-[#B86A35] transition-colors">
            View dish
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
