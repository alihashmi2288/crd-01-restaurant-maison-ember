'use client';

import { Sparkles } from 'lucide-react';
import { siteConfig } from '@/config/site';

/**
 * Refined floating bottom-right agency signature badge.
 * Keeps the corner calm and communicates template customizability.
 */
export default function OrderNowButton() {
  return (
    <div
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#D49A6A]/45 bg-[#1A1614]/92 px-3.5 py-2 text-[11px] font-medium tracking-wide text-[#F4EFE8] shadow-lg backdrop-blur-md"
      role="note"
      aria-label={siteConfig.agencyBadge}
    >
      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D49A6A]" aria-hidden="true" />
      <span>{siteConfig.agencyBadge}</span>
    </div>
  );
}
