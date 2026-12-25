'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

const inquiryOptions = [
  { value: 'reservation', label: 'Dinner Reservation' },
  { value: 'private_dining', label: 'Private Dining Room' },
  { value: 'chefs_table', label: "Chef's Tasting Table" },
  { value: 'catering', label: 'Off-Site Event / Buyout' },
  { value: 'general', label: 'General Inquiry' },
];

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    event_type: 'reservation',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.includes('@') || !formData.message.trim()) {
      setSubmitStatus({
        type: 'error',
        message: 'Please complete your name, a valid email address, and your message.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus({
        type: 'success',
        message: `Thank you, ${formData.name.trim()}. Our host desk at ${siteConfig.businessName} received your request (demo mode — connect your booking backend to go live).`,
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        event_type: 'reservation',
        message: '',
      });
    }, 350);
  };

  return (
    <div className="rounded-sm border border-[#3A312C] bg-[#241E1B] p-7 md:p-10">
      <div className="mb-8">
        <h3 className="font-display text-2xl md:text-3xl font-medium text-[#F4EFE8] mb-2">
          Send a Request
        </h3>
        <p className="text-sm text-[#C2B7AC]">
          Include your preferred date, party size, and any dietary notes. Our concierge responds within 24 hours.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="ember-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2B7AC] mb-2">
              Full Name
            </label>
            <input
              id="ember-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Claire Bennett"
              required
              className="w-full rounded-sm border border-[#3A312C] bg-[#1A1614] px-4 py-3 text-sm text-[#F4EFE8] placeholder:text-[#C2B7AC]/50 focus:border-[#D49A6A] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ember-email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2B7AC] mb-2">
              Email Address
            </label>
            <input
              id="ember-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="guest@example.com"
              required
              className="w-full rounded-sm border border-[#3A312C] bg-[#1A1614] px-4 py-3 text-sm text-[#F4EFE8] placeholder:text-[#C2B7AC]/50 focus:border-[#D49A6A] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ember-phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2B7AC] mb-2">
              Phone (Optional)
            </label>
            <input
              id="ember-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(512) 555-0148"
              className="w-full rounded-sm border border-[#3A312C] bg-[#1A1614] px-4 py-3 text-sm text-[#F4EFE8] placeholder:text-[#C2B7AC]/50 focus:border-[#D49A6A] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ember-type" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2B7AC] mb-2">
              Inquiry Type
            </label>
            <select
              id="ember-type"
              name="event_type"
              value={formData.event_type}
              onChange={handleChange}
              className="w-full rounded-sm border border-[#3A312C] bg-[#1A1614] px-4 py-3 text-sm text-[#F4EFE8] focus:border-[#D49A6A] focus:outline-none"
            >
              {inquiryOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="ember-message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#C2B7AC] mb-2">
            Details &amp; Notes
          </label>
          <textarea
            id="ember-message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Friday at 7:30 PM for 4 guests — celebrating an anniversary."
            required
            className="w-full rounded-sm border border-[#3A312C] bg-[#1A1614] px-4 py-3 text-sm text-[#F4EFE8] placeholder:text-[#C2B7AC]/50 focus:border-[#D49A6A] focus:outline-none"
          />
        </div>

        <AnimatePresence>
          {submitStatus.type && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              role="status"
              className={`flex items-start gap-2.5 rounded-sm border p-3.5 text-sm ${
                submitStatus.type === 'success'
                  ? 'border-[#D49A6A]/40 bg-[#B86A35]/15 text-[#F4EFE8]'
                  : 'border-[#E88A7B]/40 bg-[#A33224]/25 text-[#FDEAE6]'
              }`}
            >
              {submitStatus.type === 'success' ? (
                <Check className="h-4 w-4 text-[#D49A6A] mt-0.5 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-4 w-4 text-[#E88A7B] mt-0.5 shrink-0" aria-hidden="true" />
              )}
              <span>{submitStatus.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="submit"
          disabled={isSubmitting}
          className="ember-btn-primary w-full"
        >
          <span>{isSubmitting ? 'Sending Request...' : 'Submit Reservation Request'}</span>
          {!isSubmitting && <ArrowRight size={16} aria-hidden="true" />}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
