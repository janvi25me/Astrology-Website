import vedicAstrologyImg from '../assets/images/service-vedic-astrology.jpg';
import marriageMatchingImg from '../assets/images/service-marriage-matching.jpg';
import businessAstrologyImg from '../assets/images/service-business-astrology.jpg';
import satyanarayanKathaImg from '../assets/images/service-satyanarayan-katha.jpg';
import marriageCeremoniesImg from '../assets/images/service-marriage-ceremonies.jpg';
import ganeshPujaImg from '../assets/images/service-ganesh-puja.jpg';
import navChandiYagyaImg from '../assets/images/service-nav-chandi-yagya.jpg';
import gruhPraveshImg from '../assets/images/service-gruh-pravesh.jpg';
import vastuPujaImg from '../assets/images/service-vastu-puja.jpg';

export type ServiceCategory = 'Astrology & Guidance' | 'Pooja & Ceremonies';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  idealFor: string[];
  preparationNote: string;
  image: string;
  imageAlt: string;
  featured: boolean;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'vedic-astrology',
    slug: 'vedic-astrology-consultation',
    title: 'Vedic Astrology Consultation',
    category: 'Astrology & Guidance',
    shortDescription:
      'In-depth Janma Kundali analysis, planetary dasha insights, and practical Vedic remedies for life’s important decisions.',
    fullDescription:
      'A personal Vedic Astrology consultation with Rashmin Pandit examines your birth chart (Janma Kundali), planetary placements, Nakshatra alignments, and ongoing Dasha periods through classical Jyotish principles. Whether you are navigating career transitions, family milestones, or personal clarity in Dubai and the UAE, sessions offer calm, thoughtful guidance rooted in authentic scripture.',
    highlights: [
      'Detailed Janma Kundali & planetary transit (Gochar) review',
      'Mahadasha and Antardasha period analysis for upcoming phases',
      'Muhurat guidance for auspicious personal and family beginnings',
      'Traditional, accessible spiritual remedies tailored to your chart',
    ],
    idealFor: [
      'Individuals seeking clarity on career, personal growth, or relocation',
      'Families looking for auspicious dates (Shubh Muhurat) for milestones',
      'Newborn naming guidance based on Nakshatra and Rashi',
    ],
    preparationNote:
      'Please share your date of birth, exact birth time, and place of birth when scheduling your consultation.',
    image: vedicAstrologyImg,
    imageAlt:
      'Traditional Vedic Kundali birth chart scroll with brass astrolabe, rudraksha beads, and glowing diya',
    featured: true,
  },
  {
    id: 'marriage-matching',
    slug: 'marriage-matching-kundali-milan',
    title: 'Marriage Matching & Kundali Milan',
    category: 'Astrology & Guidance',
    shortDescription:
      'Comprehensive Ashtakoota Guna Milan and horoscopic compatibility evaluation to support harmonious lifelong partnerships.',
    fullDescription:
      'Kundali Milan goes beyond a numerical score to evaluate emotional harmony, family values, longevity, and planetary balance between prospective partners. Rashmin Pandit conducts thorough traditional compatibility reviews with sensitivity and clarity, helping families in the UAE take confident steps toward marriage.',
    highlights: [
      '36-point Ashtakoota Guna Milan compatibility assessment',
      'Manglik / Kuja Dosha & planetary strength evaluation',
      'Navamsa (D-9) chart inspection for long-term marital harmony',
      'Auspicious engagement and wedding Muhurat recommendations',
    ],
    idealFor: [
      'Prospective brides, grooms, and families finalizing marriage alliances',
      'Couples seeking auspicious dates for engagement and wedding rituals',
    ],
    preparationNote:
      'Keep the date, time, and place of birth for both individuals ready prior to your appointment.',
    image: marriageMatchingImg,
    imageAlt:
      'Two traditional parchment kundali scrolls tied with sacred mauli thread beside kumkum and marigold flowers',
    featured: true,
  },
  {
    id: 'business-astrology',
    slug: 'business-problems-astrology-guidance',
    title: 'Business Problems – Astrology Guidance',
    category: 'Astrology & Guidance',
    shortDescription:
      'Vedic chart alignment, auspicious launch timings, and spiritual guidance for entrepreneurs and business leaders in the UAE.',
    fullDescription:
      'Running or expanding an enterprise in a dynamic hub like Dubai demands sound strategy alongside favorable timing. Through Vedic astrology and Muhurat Shastra, Rashmin Pandit assists business owners with evaluating planetary cycles, partnership compatibility, venture launch dates, and traditional remedies to overcome recurring obstacles.',
    highlights: [
      'Entrepreneurial Kundali assessment for career and business cycles',
      'Shubh Muhurat selection for company registration, office opening, or contracts',
      'Compatibility analysis for key business partnerships',
      'Traditional Vedic and Vastu alignment insights for workplaces',
    ],
    idealFor: [
      'Founders launching new businesses or opening offices in Dubai & the UAE',
      'Professionals experiencing prolonged stagnation or partnership uncertainty',
    ],
    preparationNote:
      'Share the primary founder’s birth details along with key questions or proposed launch dates.',
    image: businessAstrologyImg,
    imageAlt:
      'Antique brass Sri Yantra geometric plate, compass, and traditional almanac illuminated by a warm oil lamp',
    featured: false,
  },
  {
    id: 'satyanarayan-katha',
    slug: 'satyanarayan-katha',
    title: 'Satyanarayan Katha',
    category: 'Pooja & Ceremonies',
    shortDescription:
      'Devotional Bhagwan Satyanarayan Puja and sacred storytelling performed with full Vedic vidhi for peace and gratitude.',
    fullDescription:
      'Performed on Purnima, Ekadashi, anniversaries, or after joyful milestones, the Satyanarayan Katha invokes the blessings of Lord Vishnu for family well-being, harmony, and gratitude. Rashmin Pandit leads the ritual and sacred narration in a warm, inclusive manner so every family member and guest can participate meaningfully.',
    highlights: [
      'Complete Kalash Sthapana, Ganapati Smaran & Navagraha invocation',
      'Traditional recitation of the five sacred Satyanarayan Katha chapters',
      'Aarti, Panchamrit and Prasad offering rituals',
      'Clear guidance on Samagri and family seating arrangements',
    ],
    idealFor: [
      'Thanksgiving after a milestone, new job, or family celebration',
      'Monthly Purnima or annual household blessings in Dubai homes',
    ],
    preparationNote:
      'An itemized Samagri and Prasad list (including Panchamrit and Sheera ingredients) is provided upon booking.',
    image: satyanarayanKathaImg,
    imageAlt:
      'Traditional Satyanarayan Puja altar with brass kalash, mango leaves, coconut, marigolds, and glowing diyas',
    featured: true,
  },
  {
    id: 'marriage-ceremonies',
    slug: 'marriage-functions-wedding-ceremonies',
    title: 'Marriage Functions & Wedding Ceremonies',
    category: 'Pooja & Ceremonies',
    shortDescription:
      'Authentic Hindu Vivah Sanskar rituals—from Ganesh Sthapana and Mandap Muhurat to Saptapadi—conducted with grace.',
    fullDescription:
      'A Hindu wedding is a sacred union of two families witnessed by Agni and Vedic mantras. Rashmin Pandit officiates pre-wedding and wedding ceremonies across Dubai and the UAE with dignity, clarity, and warmth—explaining the meaning of Kanyadaan, Havan, Mangal Phera, and Saptapadi so both families and international guests feel deeply connected.',
    highlights: [
      'Pre-wedding rituals: Ganesh Puja, Mandap Muhurat, Haldi & Graha Shanti',
      'Complete Vivah Sanskar with Agni Sthapana, Pheras & Saptapadi',
      'Bilingual explanation of sacred Sanskrit vows for guests and family',
      'Coordination with families and venue teams across Dubai & UAE hotels/homes',
    ],
    idealFor: [
      'Destination weddings and family marriage ceremonies across the UAE',
      'Intimate home-based Vedic Vivah Sanskars and engagement rituals',
    ],
    preparationNote:
      'Early consultation is encouraged to confirm auspicious wedding dates, ceremony timeline, and regional customs.',
    image: marriageCeremoniesImg,
    imageAlt:
      'Hindu wedding mandap with sacred havan fire, marigold and rose varmala garlands, and brass kalash',
    featured: true,
  },
  {
    id: 'ganesh-puja',
    slug: 'ganesh-puja',
    title: 'Ganesh Puja',
    category: 'Pooja & Ceremonies',
    shortDescription:
      'Auspicious invocation of Lord Ganesha to remove obstacles and bless new ventures, festivals, and family occasions.',
    fullDescription:
      'Lord Ganesha is revered as Vighnaharta—the remover of obstacles—and is worshipped at the outset of every sacred undertaking. Whether for Ganesh Chaturthi, a new business launch, vehicle blessing, or household peace, Rashmin Pandit performs authentic Ganesh Puja with traditional Sankalpa, Atharvashirsha recitation, and Aarti.',
    highlights: [
      'Traditional Sankalpa, Shodashopachara Puja & Sankatnashan stotras',
      'Ganapati Atharvashirsha chanting and sacred Havan option',
      'Ideal for new offices, Diwali/Ganesh Chaturthi, and family beginnings',
    ],
    idealFor: [
      'Opening a new business, shop, or office space in Dubai',
      'Festival celebrations and auspicious family milestones',
    ],
    preparationNote:
      'Can be arranged at residences, offices, or community venues with customized Puja Samagri guidance.',
    image: ganeshPujaImg,
    imageAlt:
      'Antique brass Lord Ganesha murti surrounded by orange marigold garlands, hibiscus, modak, and glowing diyas',
    featured: false,
  },
  {
    id: 'nav-chandi-yagya',
    slug: 'nav-chandi-yagya',
    title: 'Nav Chandi Yagya',
    category: 'Pooja & Ceremonies',
    shortDescription:
      'Sacred Devi invocation, Durga Saptashati path, and Vedic Havan conducted with strict ritual discipline and devotion.',
    fullDescription:
      'Nav Chandi Yagya is a powerful Vedic ceremony dedicated to Maa Durga, celebrating spiritual strength, protection, and harmony. Conducted strictly in accordance with scriptural vidhi, the ritual includes Kalash Sthapana, Durga Saptashati path, sacred Ahuti offerings into the Havan Kund, and Purnahuti.',
    highlights: [
      'Scriptural Sankalpa, Devi Avahan, and Durga Saptashati recitation',
      'Vedic Havan (Agni offerings) culminating in Purnahuti and Aarti',
      'Performed during Navratri or on auspicious Muhurat dates',
      'Detailed planning support for home or community venues in the UAE',
    ],
    idealFor: [
      'Families seeking Maa Durga’s blessings for protection, peace, and spiritual renewal',
      'Navratri or major family milestone observance',
    ],
    preparationNote:
      'Because this is an elaborate ceremony, please enquire early to arrange Muhurat, venue fire-safety compliance, and Samagri.',
    image: navChandiYagyaImg,
    imageAlt:
      'Copper and brass Yagya havan kund with sacred ceremonial fire, sruva ladle, kalash, and maroon backdrop',
    featured: false,
  },
  {
    id: 'gruh-pravesh',
    slug: 'gruh-pravesh-puja',
    title: 'Gruh Pravesh Puja',
    category: 'Pooja & Ceremonies',
    shortDescription:
      'Traditional Hindu housewarming ceremony to purify and bless your new villa or apartment in Dubai with positive energy.',
    fullDescription:
      'Stepping into a new home is one of life’s most cherished milestones. Rashmin Pandit conducts complete Gruh Pravesh ceremonies—including Dwar Puja, Kalash Sthapana, Navagraha Shanti, and sacred Havan—welcoming prosperity, peace, and harmony into apartments and villas across Dubai and the UAE.',
    highlights: [
      'Auspicious Gruh Pravesh Muhurat selection based on Panchang',
      'Dwar Puja (threshold worship), Kalash Sthapana & Ganapati Puja',
      'Vastu & Navagraha Shanti with Havan (or smokeless alternative where required by building rules)',
      'Warm family guidance for boiling milk and first-entry traditions',
    ],
    idealFor: [
      'Families moving into a newly purchased or rented apartment or villa in the UAE',
      'Blessing renovated living spaces before moving in',
    ],
    preparationNote:
      'Let us know whether your residence permits a traditional Havan or requires a building-friendly smokeless ritual setup.',
    image: gruhPraveshImg,
    imageAlt:
      'Auspicious home doorway with mango leaf and marigold toran, brass kalash on rice, and glowing diyas',
    featured: true,
  },
  {
    id: 'vastu-puja',
    slug: 'vastu-puja',
    title: 'Vastu Puja',
    category: 'Pooja & Ceremonies',
    shortDescription:
      'Sacred Vastu Purusha worship and directional harmony guidance for residences, commercial spaces, and new properties.',
    fullDescription:
      'Vastu Puja honors Vastu Purusha and the guardian energies of the directions to cultivate balance, serenity, and well-being inside living and working environments. Whether combined with Gruh Pravesh or performed independently for an office, villa, or commercial property in Dubai, the ceremony restores harmony without structural upheaval.',
    highlights: [
      'Vastu Purusha Mandala Sthapana and directional prayers',
      'Navagraha peace invocations and gentle energetic alignment',
      'Practical, non-disruptive Vastu placement suggestions for UAE homes & offices',
    ],
    idealFor: [
      'Residential villas, apartments, offices, and retail spaces in Dubai & UAE',
      'Addressing spatial disharmony before or after occupying a property',
    ],
    preparationNote:
      'Sharing a basic floor plan or compass orientation helps personalize your Vastu guidance.',
    image: vastuPujaImg,
    imageAlt:
      'Etched brass Vastu Purusha Mandala plate, antique compass, copper kalash, quartz crystal, and lit diya',
    featured: false,
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}
