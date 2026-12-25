'use client';

import Link from 'next/link';
import { Facebook, Instagram, Youtube, Mail, MapPin, Clock, Send, Flame } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '@/config/site';

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'subscribed' | 'error'>('idle');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setStatus('error');
      return;
    }
    setEmail('');
    setStatus('subscribed');
  };

  return (
    <footer className="bg-[#1A1614] text-[#F4EFE8] border-t border-[#3A312C] pt-16 pb-10">
      <div className="container mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#3A312C]">
          {/* Brand & Newsletter */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-2 text-[#F4EFE8]">
              <Flame className="h-5 w-5 text-[#D49A6A]" strokeWidth={1.6} aria-hidden="true" />
              <span className="font-display text-2xl font-semibold tracking-[0.03em]">
                {siteConfig.brandWordPrimary}{' '}
                <span className="italic font-normal text-[#D49A6A]">{siteConfig.brandWordSecondary}</span>
              </span>
            </Link>
            <p className="text-sm text-[#C2B7AC] leading-relaxed max-w-xs">
              Seasonal notes from the hearth, cellar releases, and early access to Chef&apos;s Table evenings.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="max-w-xs" noValidate>
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address for newsletter
              </label>
              <div className="relative">
                <input
                  id="footer-newsletter"
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  className="w-full rounded-full border border-[#3A312C] bg-[#241E1B] px-4 py-2.5 pr-11 text-sm text-[#F4EFE8] placeholder:text-[#C2B7AC]/70 focus:border-[#D49A6A] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="absolute inset-y-1 right-1 inline-flex w-9 items-center justify-center rounded-full bg-[#B86A35] text-[#FFFDF9] hover:bg-[#9C5628] transition-colors"
                >
                  <Send size={15} aria-hidden="true" />
                </button>
              </div>
              {status === 'subscribed' && (
                <p className="mt-2 text-xs text-[#D49A6A]">Thank you — you&apos;re on the seasonal dispatch list.</p>
              )}
              {status === 'error' && (
                <p className="mt-2 text-xs text-[#E88A7B]">Please enter a valid email address.</p>
              )}
            </form>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D49A6A] mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-[#C2B7AC] hover:text-[#F4EFE8] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-[#C2B7AC] hover:text-[#F4EFE8] transition-colors">
                  Seasonal Menu
                </Link>
              </li>
              <li>
                <Link href="/catering" className="text-[#C2B7AC] hover:text-[#F4EFE8] transition-colors">
                  Private Dining &amp; Events
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#C2B7AC] hover:text-[#F4EFE8] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/track" className="text-[#C2B7AC] hover:text-[#F4EFE8] transition-colors">
                  Reservations
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit & Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D49A6A] mb-5">
              Visit &amp; Contact
            </h3>
            <ul className="space-y-3.5 text-sm text-[#C2B7AC]">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#D49A6A] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={siteConfig.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4EFE8] transition-colors"
                >
                  {siteConfig.addressDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#D49A6A] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.emailContact}`}
                  className="hover:text-[#F4EFE8] transition-colors"
                >
                  {siteConfig.emailContact}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={16} className="text-[#D49A6A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {siteConfig.hoursLine1}
                  <br />
                  {siteConfig.hoursLine2}
                </span>
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#D49A6A] mb-5">
              Follow
            </h3>
            <div className="flex items-center gap-3">
              {[
                { href: siteConfig.social.instagram, label: 'Instagram', icon: <Instagram size={18} /> },
                { href: siteConfig.social.facebook, label: 'Facebook', icon: <Facebook size={18} /> },
                { href: siteConfig.social.x, label: 'X', icon: <XIcon size={17} /> },
                { href: siteConfig.social.youtube, label: 'YouTube', icon: <Youtube size={18} /> },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3A312C] text-[#C2B7AC] hover:border-[#D49A6A] hover:text-[#D49A6A] transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="mt-5 text-xs text-[#C2B7AC]/85">
              Valet available nightly along South Congress Avenue.
            </p>
          </div>
        </div>

        {/* Display Wordmark */}
        <div className="py-10 text-center border-b border-[#3A312C]">
          <Link href="/" className="inline-block">
            <span className="font-display text-[clamp(2.8rem,9vw,7.25rem)] font-medium leading-none tracking-[-0.02em] text-[#F4EFE8]">
              {siteConfig.brandWordPrimary}{' '}
              <span className="italic font-normal text-[#D49A6A]">{siteConfig.brandWordSecondary}</span>
            </span>
          </Link>
        </div>

        {/* Bottom Legal & Agency Credit */}
        <div className="pt-6 pb-10 sm:pb-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#C2B7AC]">
          <p>{siteConfig.agencyLine}</p>
          <p>© {currentYear} {siteConfig.businessName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
