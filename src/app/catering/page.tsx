'use client';

import Link from 'next/link';
import { Calendar, Users, Wine, Check, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';

const packages = [
  {
    name: 'The Hearth Room',
    capacity: 'Up to 24 Guests',
    icon: Calendar,
    details: [
      'Private candlelit dining salon with dedicated sommelier',
      'Four-course seasonal wood-fired menu with family-style sides',
      'Custom printed menus for your evening',
    ],
  },
  {
    name: 'Full Dining Room Buyout',
    capacity: 'Up to 60 Guests',
    icon: Users,
    details: [
      'Exclusive evening access to main room, bar, and courtyard',
      'Passed first courses & live-fire tasting progression',
      'Bespoke floral & lighting coordination available',
    ],
  },
  {
    name: "Chef's Tasting & Cellar",
    capacity: '8 to 12 Guests',
    icon: Wine,
    details: [
      'Eight-course progression hosted near the white-oak hearth',
      'Curated wine or botanical zero-proof beverage pairings',
      'Direct culinary notes on spice sourcing & aging',
    ],
  },
];

export default function CateringPage() {
  return (
    <div className="min-h-screen bg-[#F6F1EA]">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end bg-[#1A1614] overflow-hidden pb-16 pt-32">
        <img
          src="/Truck/IMG-20250603-WA0005.jpg"
          alt="Private dining and events at Maison Ember"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(26,22,20,0.52) 0%, rgba(26,22,20,0.88) 100%)',
          }}
        />
        <div className="container relative z-10 mx-auto px-5 md:px-8 max-w-5xl">
          <p className="ember-eyebrow text-[#D49A6A] mb-4">Private Dining &amp; Events</p>
          <h1 className="font-display text-4xl md:text-6xl font-medium text-[#F4EFE8] leading-[1.08] max-w-3xl">
            Celebrations Crafted{' '}
            <span className="italic font-normal text-[#D49A6A]">Around the Fire</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg text-[#E7DED3] leading-relaxed">
            Intimate milestone dinners, executive hospitality, and full-room buyouts with custom seasonal menus from our Austin kitchen.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 md:py-28 border-b border-[#E2D9CE]">
        <div className="container mx-auto px-5 md:px-8 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {packages.map((pkg) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={pkg.name}
                  className="flex flex-col justify-between rounded-sm border border-[#E2D9CE] bg-[#FFFDF9] p-8"
                >
                  <div>
                    <Icon className="h-6 w-6 text-[#B86A35] mb-5" strokeWidth={1.6} aria-hidden="true" />
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9C5628] mb-2">
                      {pkg.capacity}
                    </p>
                    <h2 className="font-display text-3xl font-medium text-[#1F1A17] mb-5">
                      {pkg.name}
                    </h2>
                    <ul className="space-y-3 text-sm text-[#635851]">
                      {pkg.details.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-[#B86A35] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="/#connect" className="ember-btn-outline-dark mt-8 w-full">
                    <span>Request Availability</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Events Desk */}
      <section className="py-20 bg-[#1A1614] text-[#F4EFE8]">
        <div className="container mx-auto px-5 md:px-8 max-w-4xl text-center space-y-6">
          <p className="ember-eyebrow text-[#D49A6A]">Events Desk</p>
          <h2 className="font-display text-3xl md:text-5xl font-medium">
            Plan Your Gathering With Our Team
          </h2>
          <p className="text-[#C2B7AC] max-w-2xl mx-auto leading-relaxed">
            Share your preferred date, guest count, and any dietary requirements. We will tailor a proposal within one business day.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-sm text-[#E7DED3]">
            <a href={`tel:${siteConfig.phoneE164}`} className="inline-flex items-center gap-2 hover:text-[#D49A6A] transition-colors">
              <Phone size={15} className="text-[#D49A6A]" aria-hidden="true" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a href={`mailto:${siteConfig.emailContact}`} className="inline-flex items-center gap-2 hover:text-[#D49A6A] transition-colors">
              <Mail size={15} className="text-[#D49A6A]" aria-hidden="true" />
              <span>{siteConfig.emailContact}</span>
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-[#D49A6A]" aria-hidden="true" />
              <span>{siteConfig.addressDisplay}</span>
            </span>
          </div>
          <div className="pt-4">
            <Link href="/#connect" className="ember-btn-primary">
              <span>Start a Private Event Inquiry</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
