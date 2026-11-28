/**
 * Testimonials Data
 *
 * IMPORTANT: No fabricated customer reviews or fake customer identities are included.
 * Replace these clearly marked placeholder entries with verified client testimonials
 * as they are received.
 */

export interface TestimonialItem {
  id: string;
  isPlaceholder: boolean;
  label: string;
  clientDisplay: string;
  location: string;
  serviceName: string;
  rating: number;
  quote: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'placeholder-1',
    isPlaceholder: true,
    label: 'Sample Review Placeholder',
    clientDisplay: 'Verified Client Name (To Be Added)',
    location: 'Dubai, UAE',
    serviceName: 'Vedic Astrology Consultation',
    rating: 5,
    quote:
      '[Sample Placeholder] Space reserved for an authentic client review sharing their experience with Rashmin Pandit’s Kundali reading and personal Vedic guidance in Dubai.',
  },
  {
    id: 'placeholder-2',
    isPlaceholder: true,
    label: 'Sample Review Placeholder',
    clientDisplay: 'Verified Family Name (To Be Added)',
    location: 'Dubai, UAE',
    serviceName: 'Gruh Pravesh & Vastu Puja',
    rating: 5,
    quote:
      '[Sample Placeholder] Space reserved for genuine family feedback regarding auspicious Muhurat selection, peaceful mantra chanting, and Gruh Pravesh ceremony arrangements.',
  },
  {
    id: 'placeholder-3',
    isPlaceholder: true,
    label: 'Sample Review Placeholder',
    clientDisplay: 'Verified Couple / Family (To Be Added)',
    location: 'Abu Dhabi / Sharjah, UAE',
    serviceName: 'Marriage Matching & Wedding Ceremonies',
    rating: 5,
    quote:
      '[Sample Placeholder] Space reserved for a real testimonial covering Kundali Milan clarity and traditional Hindu wedding ritual guidance across the UAE.',
  },
  {
    id: 'placeholder-4',
    isPlaceholder: true,
    label: 'Sample Review Placeholder',
    clientDisplay: 'Verified Business Owner (To Be Added)',
    location: 'Dubai, UAE',
    serviceName: 'Business Problems – Astrology Guidance',
    rating: 5,
    quote:
      '[Sample Placeholder] Space reserved for authentic feedback from a Dubai entrepreneur or business client who sought Vedic astrology timing and Vastu insights.',
  },
];
