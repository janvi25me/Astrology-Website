import { Phone, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '../config/siteConfig';

export function FloatingContactButtons() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="hidden md:flex fixed bottom-6 right-6 z-50 flex-col items-end gap-3.5"
      aria-label="Quick contact actions"
    >
      {/* WhatsApp Button */}
      <motion.a
        href={getWhatsAppHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${siteConfig.brand.name}`}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-[#1F7A4D] text-white shadow-lg shadow-black/20 border-2 border-gold/70 hover:bg-[#19653F] transition-colors"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-maroon-deep px-3 py-1.5 text-xs font-medium text-ivory opacity-0 shadow-md border border-gold/30 transition-opacity duration-200 group-hover:opacity-100">
          WhatsApp {siteConfig.contact.phone.display}
        </span>
      </motion.a>

      {/* Phone Call Button */}
      <motion.a
        href={getPhoneHref()}
        aria-label={`Call ${siteConfig.brand.name} at ${siteConfig.contact.phone.display}`}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-maroon text-gold-light shadow-lg shadow-black/25 border-2 border-gold/80 hover:bg-burgundy transition-colors"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg bg-maroon-deep px-3 py-1.5 text-xs font-medium text-ivory opacity-0 shadow-md border border-gold/30 transition-opacity duration-200 group-hover:opacity-100">
          Call {siteConfig.contact.phone.display}
        </span>
      </motion.a>
    </div>
  );
}
