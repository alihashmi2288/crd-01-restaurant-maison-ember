'use client';

import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function TrackOrderPage() {
  return (
    <div className="min-h-screen bg-[#F6F1EA] flex items-center justify-center px-5 pt-28 pb-20">
      <div className="max-w-xl w-full rounded-sm border border-[#E2D9CE] bg-[#FFFDF9] p-10 md:p-12 text-center">
        <div className="mx-auto mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#E2D9CE] bg-[#F6F1EA] text-[#B86A35]">
          <Calendar className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
        </div>

        <p className="ember-eyebrow text-[#B86A35] mb-3">Concierge</p>
        <h1 className="font-display text-3xl md:text-4xl font-medium text-[#1F1A17] mb-4">
          Reservations &amp; Requests
        </h1>
        <p className="text-[#635851] leading-relaxed mb-8">
          Dining room reservations, private dining inquiries, and special requests are coordinated directly with our South Congress host desk.
        </p>

        <Link href="/#connect" className="ember-btn-primary">
          <span>Request a Table</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>

        <div className="mt-8 border-t border-[#E2D9CE] pt-6 text-sm text-[#635851]">
          Prefer to speak with us? Call{' '}
          <a href={`tel:${siteConfig.phoneE164}`} className="font-semibold text-[#9C5628] hover:underline">
            {siteConfig.phoneDisplay}
          </a>{' '}
          or email{' '}
          <a href={`mailto:${siteConfig.emailContact}`} className="font-semibold text-[#9C5628] hover:underline">
            {siteConfig.emailContact}
          </a>
          .
        </div>
      </div>
    </div>
  );
}
