/**
 * Central Business Configuration for JAHNAVI Astrology
 *
 * Update phone numbers, email, location, social links, and Google Reviews URL
 * in this single file. All components read from this configuration.
 */

export interface SocialLinkConfig {
  label: string;
  platform: 'instagram' | 'facebook' | 'youtube';
  url: string;
  isConfigured: boolean;
}

export const siteConfig = {
  brand: {
    name: 'JAHNAVI Astrology',
    shortName: 'JAHNAVI',
    tagline: 'Divine Guidance. Sacred Traditions. Peaceful Beginnings.',
    category: 'Vedic Astrology, Marriage Matching, Hindu Pooja & Religious Ceremonies',
    practitionerName: 'Rashmin Pandit',
    practitionerRole: 'Vedic Astrologer & Hindu Priest (Pandit)',
    copyrightYear: new Date().getFullYear(),
  },

  contact: {
    /**
     * Primary UAE contact number used for all Call and WhatsApp buttons site-wide.
     * Keep `e164` in +971... format and `whatsappDigits` without the '+' sign.
     */
    phone: {
      e164: '+971547193641',
      display: '+971 547193641',
      whatsappDigits: '971547193641',
      whatsappPrefillMessage:
        'Namaste Rashmin Pandit ji, I would like to enquire about a consultation / pooja service with JAHNAVI Astrology in Dubai.',
      isPlaceholder: false,
    },
    /**
     * Secondary India (+91) contact number mentioned on Contact & Footer.
     * Replace placeholder digits once confirmed.
     */
    indiaPhone: {
      e164: '+91XXXXXXXXXX',
      display: '+91 XXXXX XXXXX',
      label: 'India Contact (+91)',
      isPlaceholder: true,
    },
    /**
     * Configurable business email (update when official mailbox is provisioned).
     */
    email: {
      address: 'contact@jahnaviastrology.ae',
      isPlaceholder: true,
    },
    location: {
      city: 'Dubai',
      country: 'United Arab Emirates',
      serviceArea: 'Dubai & Across All Emirates (UAE)',
      addressNote:
        'Available for in-person ceremonies across Dubai, Abu Dhabi, Sharjah & the UAE, as well as private online Vedic consultations.',
    },
    hours: 'By Prior Appointment — Morning & Evening Slots (UAE Time)',
  },

  reviews: {
    /**
     * Add your verified Google Business Profile review link when ready.
     */
    googleReviewsUrl: '',
    hasGoogleReviewsUrl: false,
  },

  socialLinks: [
    {
      label: 'Instagram',
      platform: 'instagram',
      url: '',
      isConfigured: false,
    },
    {
      label: 'Facebook',
      platform: 'facebook',
      url: '',
      isConfigured: false,
    },
    {
      label: 'YouTube',
      platform: 'youtube',
      url: '',
      isConfigured: false,
    },
  ] as SocialLinkConfig[],

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Contact Us', path: '/contact' },
  ],
} as const;

export function getPhoneHref(): string {
  return `tel:${siteConfig.contact.phone.e164}`;
}

export function getIndiaPhoneHref(): string {
  return `tel:${siteConfig.contact.indiaPhone.e164}`;
}

export function getWhatsAppHref(customMessage?: string): string {
  const digits = siteConfig.contact.phone.whatsappDigits;
  const text = encodeURIComponent(
    customMessage ?? siteConfig.contact.phone.whatsappPrefillMessage,
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function getEmailHref(subject?: string): string {
  const addr = siteConfig.contact.email.address;
  if (!subject) return `mailto:${addr}`;
  return `mailto:${addr}?subject=${encodeURIComponent(subject)}`;
}
