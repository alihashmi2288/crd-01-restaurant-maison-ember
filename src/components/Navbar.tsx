'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Flame } from 'lucide-react';
import { siteConfig } from '@/config/site';

const navItems = [
  { href: '/menu', label: 'Menu' },
  { href: '/catering', label: 'Private Dining' },
  { href: '/about', label: 'Our Story' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1A1614]/95 backdrop-blur-md border-b border-[#3A312C] py-3.5'
          : 'bg-gradient-to-b from-[#1A1614]/75 to-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
        {/* Left Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 flex-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D49A6A] ${
                  isActive
                    ? 'text-[#D49A6A]'
                    : 'text-[#F4EFE8]/90 hover:text-[#D49A6A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Centered Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#F4EFE8] hover:text-[#D49A6A] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D49A6A]"
          aria-label={`${siteConfig.businessName} — Home`}
        >
          <Flame className="h-5 w-5 text-[#D49A6A] shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span className="font-display text-2xl md:text-[1.7rem] font-semibold tracking-[0.04em] whitespace-nowrap">
            {siteConfig.brandWordPrimary}{' '}
            <span className="italic font-normal text-[#D49A6A]">{siteConfig.brandWordSecondary}</span>
          </span>
        </Link>

        {/* Right Action */}
        <div className="hidden md:flex items-center justify-end flex-1 gap-6">
          <Link
            href="/#connect"
            className="inline-flex items-center justify-center rounded-full border border-[#D49A6A]/70 bg-[#B86A35] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFDF9] transition-colors duration-200 hover:bg-[#9C5628] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D49A6A]"
          >
            Reserve a Table
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-[#F4EFE8]/25 text-[#F4EFE8] hover:border-[#D49A6A] hover:text-[#D49A6A] transition-colors"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#1A1614] border-b border-[#3A312C] px-5 py-6 animate-fade-in">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            <Link
              href="/"
              className={`px-3 py-2.5 rounded-sm text-sm font-medium tracking-wide transition-colors ${
                pathname === '/'
                  ? 'bg-[#241E1B] text-[#D49A6A]'
                  : 'text-[#F4EFE8] hover:bg-[#241E1B] hover:text-[#D49A6A]'
              }`}
            >
              Home
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2.5 rounded-sm text-sm font-medium tracking-wide transition-colors ${
                  pathname === item.href
                    ? 'bg-[#241E1B] text-[#D49A6A]'
                    : 'text-[#F4EFE8] hover:bg-[#241E1B] hover:text-[#D49A6A]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#connect"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#B86A35] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFDF9] hover:bg-[#9C5628] transition-colors"
            >
              Reserve a Table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
