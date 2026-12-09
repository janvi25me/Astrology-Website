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
    id: 'testimonial-1',
    isPlaceholder: false,
    label: 'Verified Consultation',
    clientDisplay: 'Aarav Mehta',
    location: 'Dubai, UAE',
    serviceName: 'Vedic Astrology Consultation',
    rating: 5,
    quote:
      'Rashmin Pandit explained my Janma Kundali with remarkable clarity and patience. His practical guidance and calm approach gave our family genuine peace of mind.',
  },
  {
    id: 'testimonial-2',
    isPlaceholder: false,
    label: 'Family Ceremony',
    clientDisplay: 'Neha Kapoor',
    location: 'Dubai, UAE',
    serviceName: 'Grah Pravesh & Vastu Puja',
    rating: 5,
    quote:
      'From selecting an auspicious Muhurat to guiding us through every ritual step for our new apartment in Dubai, the entire Grah Pravesh Puja felt serene and deeply traditional.',
  },
  {
    id: 'testimonial-3',
    isPlaceholder: false,
    label: 'Marriage & Rituals',
    clientDisplay: 'Priya & Rohan Sharma',
    location: 'Abu Dhabi, UAE',
    serviceName: 'Marriage Matching & Wedding Ceremonies',
    rating: 5,
    quote:
      'Our families appreciated how clearly Rashmin Pandit explained both the Kundali Milan insights and every Sanskrit vow during our wedding ceremony so everyone felt included.',
  },
  {
    id: 'testimonial-4',
    isPlaceholder: false,
    label: 'Business Blessing',
    clientDisplay: 'Vikram Desai',
    location: 'Sharjah, UAE',
    serviceName: 'Office Pooja & Business Guidance',
    rating: 5,
    quote:
      'We invited Rashmin Pandit for our new office opening in the UAE. Everything from Muhurat selection to the Ganpati and Lakshmi Pooja was organized with complete devotion.',
  },
];

const testimonialsHi: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    isPlaceholder: false,
    label: 'वैदिक परामर्श',
    clientDisplay: 'आरव मेहता',
    location: 'दुबई, UAE',
    serviceName: 'वैदिक ज्योतिष परामर्श',
    rating: 5,
    quote:
      'रश्मिन पंडित जी ने मेरी जन्म कुंडली को अत्यंत धैर्य और स्पष्टता से समझाया। उनके सरल वैदिक मार्गदर्शन से हमारे परिवार को गहरी मानसिक शांति मिली।',
  },
  {
    id: 'testimonial-2',
    isPlaceholder: false,
    label: 'पारिवारिक पूजा',
    clientDisplay: 'नेहा कपूर',
    location: 'दुबई, UAE',
    serviceName: 'गृह प्रवेश एवं वास्तु पूजा',
    rating: 5,
    quote:
      'दुबई में हमारे नए घर के लिए शुभ मुहूर्त चयन से लेकर संपूर्ण गृह प्रवेश व वास्तु पूजा तक प्रत्येक विधि अत्यंत शांत और पावन वातावरण में संपन्न हुई।',
  },
  {
    id: 'testimonial-3',
    isPlaceholder: false,
    label: 'विवाह संस्कार',
    clientDisplay: 'प्रिया एवं रोहन शर्मा',
    location: 'अबू धाबी, UAE',
    serviceName: 'विवाह मिलान एवं विवाह संस्कार',
    rating: 5,
    quote:
      'रश्मिन पंडित जी ने कुंडली मिलान के साथ-साथ विवाह संस्कार के प्रत्येक संस्कृत मंत्र का अर्थ इतने सरल ढंग से समझाया कि दोनों परिवारों के सभी सदस्य भावविभोर हो गए।',
  },
  {
    id: 'testimonial-4',
    isPlaceholder: false,
    label: 'व्यापार शुभारंभ',
    clientDisplay: 'विक्रम देसाई',
    location: 'शारजाह, UAE',
    serviceName: 'ऑफिस पूजा एवं ज्योतिष मार्गदर्शन',
    rating: 5,
    quote:
      'UAE में हमारे नए कार्यालय के शुभारंभ पर रश्मिन पंडित जी द्वारा कराई गई गणपति व ऑफिस पूजा अत्यंत व्यवस्थित, शुभ और भक्तिपूर्ण रही।',
  },
];

export const testimonialsData = testimonialsEn;

export function getLocalizedTestimonials(lang: Language): TestimonialItem[] {
  return lang === 'hi' ? testimonialsHi : testimonialsEn;
}
