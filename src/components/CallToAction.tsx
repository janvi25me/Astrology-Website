import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CalendarCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig, getPhoneHref, getWhatsAppHref } from '../config/siteConfig';

interface CallToActionProps {
  title?: string;
  description?: string;
}

export function CallToAction({
  title = 'Seek Auspicious Guidance for Your Family or Venture',
  description = `Connect with ${siteConfig.brand.practitionerName} at ${siteConfig.brand.name} for private Vedic Astrology consultations, Kundali Milan, or traditional Hindu Pooja ceremonies across Dubai and the UAE.`,
}: CallToActionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl bg-maroon-radial border border-gold/45 px-6 py-12 sm:px-12 sm:py-16 text-center text-ivory shadow-xl"
        >
          <div className="bg-mandala-pattern absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
              Dubai &amp; Across UAE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold text-ivory leading-tight">
              {title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-ivory/85 leading-relaxed">
              {description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm sm:text-base font-semibold text-maroon-deep shadow-md hover:bg-gold-light transition-colors"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book a Consultation</span>
              </Link>

              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1F7A4D] border border-gold/40 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#19653F] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>

              <a
                href={getPhoneHref()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-gold/55 bg-maroon-deep/50 px-6 py-3.5 text-sm sm:text-base font-semibold text-ivory hover:bg-maroon transition-colors"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Call {siteConfig.contact.phone.display}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
