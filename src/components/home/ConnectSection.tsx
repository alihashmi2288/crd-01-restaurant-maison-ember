'use client';

import { MapPin, Clock, Phone, Mail, ExternalLink } from 'lucide-react';
import ContactForm from '../contact/ContactForm';
import { siteConfig } from '@/config/site';

const ConnectSection = () => {
  return (
    <section id="connect" className="py-20 md:py-28 bg-[#1A1614] text-[#F4EFE8]">
      <div className="container mx-auto px-5 md:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column — Concierge & Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="ember-eyebrow text-[#D49A6A] mb-3">Reservations &amp; Inquiries</p>
              <h2 className="font-display text-3xl md:text-5xl font-medium text-[#F4EFE8] leading-[1.1] mb-4">
                Reserve Your Evening
              </h2>
              <p className="text-[#C2B7AC] leading-relaxed">
                Request a table for dinner, inquire about dietary accommodations, or start planning a private event in our hearth dining room.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#3A312C] pt-7 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D49A6A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F4EFE8]">Location</p>
                  <a
                    href={siteConfig.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#C2B7AC] hover:text-[#D49A6A] transition-colors"
                  >
                    <span>{siteConfig.addressDisplay}</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#D49A6A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F4EFE8]">Host Desk</p>
                  <a
                    href={`tel:${siteConfig.phoneE164}`}
                    className="text-[#C2B7AC] hover:text-[#D49A6A] transition-colors tabular-nums"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#D49A6A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F4EFE8]">Concierge</p>
                  <a
                    href={`mailto:${siteConfig.emailContact}`}
                    className="text-[#C2B7AC] hover:text-[#D49A6A] transition-colors"
                  >
                    {siteConfig.emailContact}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#D49A6A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F4EFE8]">Hours</p>
                  <p className="text-[#C2B7AC]">{siteConfig.hoursLine1}</p>
                  <p className="text-[#C2B7AC]">{siteConfig.hoursLine2}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Contact / Reservation Request Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConnectSection;
