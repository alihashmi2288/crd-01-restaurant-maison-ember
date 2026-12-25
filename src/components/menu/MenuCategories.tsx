import Link from 'next/link';
import { Flame, Wine, Leaf } from 'lucide-react';

const MenuCategories = () => {
  return (
    <div className="w-full bg-[#EFE8DD] border-b border-[#E2D9CE]">
      <div className="container mx-auto px-5 md:px-8 max-w-6xl py-5 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-[#635851]">
        <div className="flex flex-wrap items-center gap-6">
          <span className="inline-flex items-center gap-2 text-[#1F1A17]">
            <Flame size={14} className="text-[#B86A35]" aria-hidden="true" />
            Wood-Fired Over White Oak
          </span>
          <span className="inline-flex items-center gap-2 text-[#1F1A17]">
            <Leaf size={14} className="text-[#2F5E44]" aria-hidden="true" />
            Vegetarian Options Available
          </span>
          <span className="inline-flex items-center gap-2 text-[#1F1A17]">
            <Wine size={14} className="text-[#B86A35]" aria-hidden="true" />
            Cellar &amp; Zero-Proof Pairings
          </span>
        </div>
        <Link
          href="/#connect"
          className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9C5628] hover:underline"
        >
          Reserve for Dinner →
        </Link>
      </div>
    </div>
  );
};

export default MenuCategories;
