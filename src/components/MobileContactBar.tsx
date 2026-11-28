import { Phone, MessageCircle } from 'lucide-react';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '../config/siteConfig';

export function MobileContactBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-maroon-deep/95 backdrop-blur-md border-t border-gold/40 px-3 py-2.5 shadow-[0_-6px_24px_rgba(0,0,0,0.2)]"
      role="region"
      aria-label="Mobile quick contact bar"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={getPhoneHref()}
          aria-label={`Call ${siteConfig.brand.name}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-maroon-deep shadow-sm active:scale-[0.98] transition-transform"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${siteConfig.brand.name}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F7A4D] px-4 py-2.5 text-sm font-semibold text-white border border-gold/40 shadow-sm active:scale-[0.98] transition-transform"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
