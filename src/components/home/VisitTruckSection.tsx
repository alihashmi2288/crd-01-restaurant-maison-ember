'use client';

import { MapPin, Clock, Car, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';

const VisitTruckSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FFFDF9] border-b border-[#E2D9CE]">
      <div className="container mx-auto px-5 md:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="ember-eyebrow text-[#B86A35]">Find the Dining Room</p>
            <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1F1A17] leading-[1.1]">
              Visit Us on{' '}
              <span className="italic font-normal text-[#9C5628]">South Congress</span>
            </h2>
            <p className="text-[#635851] leading-relaxed">
              Set just off the main avenue in Austin&apos;s historic South Congress district, our dining room welcomes walk-in bar seating nightly alongside reserved tables.
            </p>

            <div className="space-y-4 border-t border-[#E2D9CE] pt-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#B86A35] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1F1A17]">Address</p>
                  <p className="text-[#635851]">{siteConfig.addressDisplay}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#B86A35] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1F1A17]">Dinner Service</p>
                  <p className="text-[#635851]">
                    {siteConfig.hoursLine1} · {siteConfig.hoursLine2}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Car className="h-4 w-4 text-[#B86A35] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1F1A17]">Parking</p>
                  <p className="text-[#635851]">Complimentary street parking nearby &amp; evening valet at the front door.</p>
                </div>
              </div>
            </div>

            <a
              href={siteConfig.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ember-btn-outline-dark mt-2"
            >
              <span>Open in Google Maps</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-sm border border-[#E2D9CE] bg-[#EFE8DD] aspect-[16/10]">
              <iframe
                title="Maison Ember Location — South Congress Ave, Austin, TX"
                src="https://www.google.com/maps?q=1408+South+Congress+Ave,+Austin,+TX+78704&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisitTruckSection;
