import { Language } from '../context/LanguageContext';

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

const testimonialsEn: TestimonialItem[] = [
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

const testimonialsHi: TestimonialItem[] = [
  {
    id: 'placeholder-1',
    isPlaceholder: true,
    label: 'नमूना समीक्षा (Placeholder)',
    clientDisplay: 'सत्यापित ग्राहक का नाम (जोड़ा जाएगा)',
    location: 'दुबई, UAE',
    serviceName: 'वैदिक ज्योतिष परामर्श',
    rating: 5,
    quote:
      '[नमूना स्थान] दुबई में रश्मिन पंडित जी के कुंडली विश्लेषण और व्यक्तिगत वैदिक मार्गदर्शन के बारे में वास्तविक ग्राहक अनुभव के लिए आरक्षित स्थान।',
  },
  {
    id: 'placeholder-2',
    isPlaceholder: true,
    label: 'नमूना समीक्षा (Placeholder)',
    clientDisplay: 'सत्यापित परिवार का नाम (जोड़ा जाएगा)',
    location: 'दुबई, UAE',
    serviceName: 'गृह प्रवेश एवं वास्तु पूजा',
    rating: 5,
    quote:
      '[नमूना स्थान] शुभ मुहूर्त चयन, शांत मंत्रोच्चार और गृह प्रवेश पूजा व्यवस्था पर वास्तविक पारिवारिक प्रतिक्रिया के लिए आरक्षित स्थान।',
  },
  {
    id: 'placeholder-3',
    isPlaceholder: true,
    label: 'नमूना समीक्षा (Placeholder)',
    clientDisplay: 'सत्यापित दंपति / परिवार (जोड़ा जाएगा)',
    location: 'अबू धाबी / शारजाह, UAE',
    serviceName: 'विवाह मिलान एवं विवाह संस्कार',
    rating: 5,
    quote:
      '[नमूना स्थान] UAE में कुंडली मिलान और पारंपरिक हिंदू विवाह संस्कार मार्गदर्शन के वास्तविक अनुभव के लिए आरक्षित स्थान।',
  },
  {
    id: 'placeholder-4',
    isPlaceholder: true,
    label: 'नमूना समीक्षा (Placeholder)',
    clientDisplay: 'सत्यापित व्यवसाय स्वामी (जोड़ा जाएगा)',
    location: 'दुबई, UAE',
    serviceName: 'व्यापार समस्या – ज्योतिष मार्गदर्शन',
    rating: 5,
    quote:
      '[नमूना स्थान] दुबई के उद्यमी या व्यापारी की वास्तविक प्रतिक्रिया के लिए आरक्षित स्थान जिन्होंने ज्योतिष मुहूर्त और वास्तु सलाह ली।',
  },
];

export const testimonialsData = testimonialsEn;

export function getLocalizedTestimonials(lang: Language): TestimonialItem[] {
  return lang === 'hi' ? testimonialsHi : testimonialsEn;
}
