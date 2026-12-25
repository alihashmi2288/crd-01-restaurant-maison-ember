'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import MenuItemCard from '@/components/menu/MenuItemCard';
import { Search, ChevronDown } from 'lucide-react';
import { menuItems } from '@/data/menuData';

const categoryOrder = [
  'Biryani',
  'Non-Veg Curry',
  'Veg Curry',
  'Chaat',
  'Snacks',
  'Breakfast',
  'Indian Breads',
  'Chinese Non-Veg',
  'Chinese Veg',
  'Drinks',
  'Sweets',
];

export default function MenuClient() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set());
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [under10Only, setUnder10Only] = useState(false);

  const categories = useMemo(() => {
    const unique = [...new Set(menuItems.map((item) => item.category))];
    return unique.sort((a, b) => {
      const aIdx = categoryOrder.indexOf(a);
      const bIdx = categoryOrder.indexOf(b);
      if (aIdx === -1 && bIdx === -1) return a.localeCompare(b);
      if (aIdx === -1) return 1;
      if (bIdx === -1) return -1;
      return aIdx - bIdx;
    });
  }, []);

  useEffect(() => {
    if (categories.length > 0 && openCategories.size === 0) {
      setOpenCategories(new Set(categories.slice(0, 4)));
    }
  }, [categories, openCategories.size]);

  const filteredMenuItems = useMemo(() => {
    let filtered = menuItems;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q),
      );
    }
    if (vegetarianOnly) filtered = filtered.filter((item) => item.isvegetarian);
    if (spicyOnly) filtered = filtered.filter((item) => item.isspicy);
    if (under10Only) {
      filtered = filtered.filter((item) => parseFloat(item.price.replace(/[^\d.]/g, '')) < 10);
    }
    return filtered;
  }, [searchTerm, vegetarianOnly, spicyOnly, under10Only]);

  const toggleCategory = useCallback((category: string) => {
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  }, []);

  const clearFilters = () => {
    setSearchTerm('');
    setVegetarianOnly(false);
    setSpicyOnly(false);
    setUnder10Only(false);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Filter & Search Bar */}
      <div className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#E2D9CE] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setVegetarianOnly((prev) => !prev)}
            aria-pressed={vegetarianOnly}
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors border ${
              vegetarianOnly
                ? 'border-[#2F5E44] bg-[#2F5E44] text-[#FFFDF9]'
                : 'border-[#E2D9CE] bg-[#FFFDF9] text-[#1F1A17] hover:border-[#2F5E44]'
            }`}
          >
            Vegetarian
          </button>
          <button
            type="button"
            onClick={() => setSpicyOnly((prev) => !prev)}
            aria-pressed={spicyOnly}
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors border ${
              spicyOnly
                ? 'border-[#A33224] bg-[#A33224] text-[#FFFDF9]'
                : 'border-[#E2D9CE] bg-[#FFFDF9] text-[#1F1A17] hover:border-[#A33224]'
            }`}
          >
            Hearth-Spiced
          </button>
          <button
            type="button"
            onClick={() => setUnder10Only((prev) => !prev)}
            aria-pressed={under10Only}
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors border ${
              under10Only
                ? 'border-[#B86A35] bg-[#B86A35] text-[#FFFDF9]'
                : 'border-[#E2D9CE] bg-[#FFFDF9] text-[#1F1A17] hover:border-[#B86A35]'
            }`}
          >
            Under $10
          </button>
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#635851] w-4 h-4 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="menu-search" className="sr-only">
            Search seasonal dishes
          </label>
          <input
            id="menu-search"
            type="text"
            placeholder="Search dishes or ingredients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-full border border-[#E2D9CE] bg-[#FFFDF9] pl-10 pr-4 py-2.5 text-sm text-[#1F1A17] placeholder:text-[#635851]/75 focus:border-[#B86A35] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Accordions */}
      <div className="divide-y divide-[#E2D9CE]">
        {categories.map((category) => {
          const items = filteredMenuItems.filter((item) => item.category === category);
          if (items.length === 0) return null;
          const isOpen = openCategories.has(category) || searchTerm.trim().length > 0 || vegetarianOnly || spicyOnly || under10Only;

          return (
            <section key={category} className="py-5">
              <button
                type="button"
                onClick={() => toggleCategory(category)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between py-2 text-left group"
              >
                <span className="font-display text-2xl md:text-3xl font-medium text-[#1F1A17] group-hover:text-[#9C5628] transition-colors">
                  {category}
                </span>
                <span className="inline-flex items-center gap-3 text-sm text-[#635851]">
                  <span className="tabular-nums">{items.length} dishes</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B86A35] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {isOpen && (
                <div className="pt-5 pb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {filteredMenuItems.length === 0 && (
        <div className="py-16 text-center rounded-sm border border-[#E2D9CE] bg-[#FFFDF9] mt-8">
          <p className="font-display text-2xl text-[#1F1A17] mb-2">No matching dishes found</p>
          <p className="text-sm text-[#635851] mb-6">
            Try clearing a dietary filter or searching for another ingredient.
          </p>
          <button type="button" onClick={clearFilters} className="ember-btn-primary">
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
