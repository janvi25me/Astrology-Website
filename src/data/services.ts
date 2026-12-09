import { Language } from '../context/LanguageContext';
import vedicAstrologyImg from '../assets/images/service-vedic-astrology.jpg';
import marriageMatchingImg from '../assets/images/service-marriage-matching.jpg';
import businessAstrologyImg from '../assets/images/service-business-astrology.jpg';
import satyanarayanKathaImg from '../assets/images/service-satyanarayan-katha.jpg';
import marriageCeremoniesImg from '../assets/images/service-marriage-ceremonies.jpg';
import ganeshPujaImg from '../assets/images/service-ganesh-puja.jpg';
import navChandiYagyaImg from '../assets/images/service-nav-chandi-yagya.jpg';
import gruhPraveshImg from '../assets/images/service-gruh-pravesh.jpg';
import vastuPujaImg from '../assets/images/service-vastu-puja.jpg';
import officePoojaImg from '../assets/images/service-office-pooja.jpg';
import carPoojaImg from '../assets/images/service-car-pooja.jpg';
import durgaPoojaImg from '../assets/images/service-durga-pooja.jpg';

export type ServiceCategory = 'Astrology & Guidance' | 'Pooja & Ceremonies';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  idealFor: string[];
  preparationNote: string;
  image: string;
  imageAlt: string;
  featured: boolean;
}

interface ServiceLocalization {
  title: string;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  idealFor: string[];
  preparationNote: string;
  imageAlt: string;
}

interface ServiceBase extends Omit<ServiceItem, keyof ServiceLocalization> {
  en: ServiceLocalization;
  hi: ServiceLocalization;
}

const servicesBase: ServiceBase[] = [
  {
    id: 'vedic-astrology',
    slug: 'vedic-astrology-consultation',
    category: 'Astrology & Guidance',
    image: vedicAstrologyImg,
    featured: true,
    en: {
      title: 'Vedic Astrology & Kundli Prediction',
      categoryLabel: 'Astrology & Guidance',
      shortDescription:
        'In-depth Janma Kundali analysis, Kundli prediction, planetary dasha insights, and practical Vedic remedies for life’s decisions.',
      fullDescription:
        'A personal Vedic Astrology & Kundli Prediction consultation with Rashmin Pandit examines your birth chart (Janma Kundali), planetary placements, Nakshatra alignments, and ongoing Dasha periods through classical Jyotish principles. Whether you are navigating career transitions, family milestones, or personal clarity in Dubai and the UAE, sessions offer calm, thoughtful guidance rooted in authentic scripture.',
      highlights: [
        'Detailed Janma Kundali prediction & planetary transit (Gochar) review',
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
      imageAlt:
        'Traditional Vedic Kundali birth chart scroll with brass astrolabe, rudraksha beads, and glowing diya',
    },
    hi: {
      title: 'वैदिक ज्योतिष एवं कुंडली भविष्यफल',
      categoryLabel: 'ज्योतिष एवं मार्गदर्शन',
      shortDescription:
        'जीवन के महत्वपूर्ण निर्णयों हेतु गहन जन्म कुंडली विश्लेषण, भविष्यफल, ग्रह दशा विवेचन एवं सरल वैदिक उपाय।',
      fullDescription:
        'रश्मिन पंडित जी के साथ व्यक्तिगत वैदिक ज्योतिष एवं कुंडली परामर्श में आपकी जन्म कुंडली, ग्रह स्थिति, नक्षत्र और वर्तमान महादशा-अंतर्दशा का शास्त्रीय ज्योतिष सिद्धांतों के अनुसार गहन अध्ययन किया जाता है। दुबई और UAE में करियर, परिवार या व्यक्तिगत जीवन से जुड़े निर्णयों के लिए यह सत्र शांत व सटीक मार्गदर्शन प्रदान करता है।',
      highlights: [
        'विस्तृत जन्म कुंडली भविष्यफल एवं ग्रह गोचर विश्लेषण',
        'आगामी समय हेतु महादशा और अंतर्दशा का मूल्यांकन',
        'शुभ कार्यों व नई शुरुआत के लिए पंचांग मुहूर्त मार्गदर्शन',
        'कुंडली के अनुसार सरल, पारंपरिक और व्यावहारिक वैदिक उपाय',
      ],
      idealFor: [
        'करियर, उन्नति या स्थान परिवर्तन पर स्पष्टता चाहने वाले व्यक्ति',
        'परिवार के शुभ अवसरों हेतु शुभ मुहूर्त की प्रतीक्षा कर रहे परिवार',
        'नक्षत्र और राशि के अनुसार नवजात शिशु के नामकरण हेतु मार्गदर्शन',
      ],
      preparationNote:
        'परामर्श बुक करते समय कृपया अपनी जन्म तिथि, जन्म का सटीक समय और जन्म स्थान अवश्य साझा करें।',
      imageAlt:
        'पीतल के यंत्र, रुद्राक्ष माला और प्रज्वलित दीपक के साथ पारंपरिक वैदिक जन्म कुंडली',
    },
  },
  {
    id: 'marriage-matching',
    slug: 'marriage-matching-kundali-milan',
    category: 'Astrology & Guidance',
    image: marriageMatchingImg,
    featured: true,
    en: {
      title: 'Marriage Matching & Kundali Milan',
      categoryLabel: 'Astrology & Guidance',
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
      imageAlt:
        'Two traditional parchment kundali scrolls tied with sacred mauli thread beside kumkum and marigold flowers',
    },
    hi: {
      title: 'विवाह मिलान एवं कुंडली मिलान',
      categoryLabel: 'ज्योतिष एवं मार्गदर्शन',
      shortDescription:
        'सुखद एवं सामंजस्यपूर्ण दांपत्य जीवन हेतु संपूर्ण अष्टकूट गुण मिलान और ग्रह अनुकूलता परीक्षण।',
      fullDescription:
        'कुंडली मिलान केवल गुणों की संख्या तक सीमित नहीं है, बल्कि भावी वर-वधू के भावनात्मक तालमेल, पारिवारिक मूल्यों और ग्रह संतुलन का गहन परीक्षण है। रश्मिन पंडित संवेदनशीलता व स्पष्टता के साथ पारंपरिक कुंडली मिलान कर UAE के परिवारों को विवाह संबंधी सही निर्णय लेने में सहायता करते हैं।',
      highlights: [
        '36 गुणों का संपूर्ण अष्टकूट मिलान विश्लेषण',
        'मांगलिक दोष एवं ग्रह बल का विस्तृत परीक्षण',
        'दीर्घकालिक वैवाहिक सुख हेतु नवांश (D-9) कुंडली अध्ययन',
        'सगाई और विवाह के लिए शुभ मुहूर्त सुझाव',
      ],
      idealFor: [
        'विवाह संबंध तय करने वाले वर, वधू एवं उनके परिवारजन',
        'सगाई व विवाह अनुष्ठानों के लिए शुभ तिथि चाहने वाले युगल',
      ],
      preparationNote:
        'कृपया परामर्श से पूर्व वर और वधू दोनों की जन्म तिथि, समय व स्थान तैयार रखें।',
      imageAlt:
        'कुमकुम और गेंदे के फूलों के साथ पवित्र मौली से बंधी दो पारंपरिक कुंडली पट्टियां',
    },
  },
  {
    id: 'business-astrology',
    slug: 'business-problems-astrology-guidance',
    category: 'Astrology & Guidance',
    image: businessAstrologyImg,
    featured: false,
    en: {
      title: 'Business Problems – Astrology Guidance',
      categoryLabel: 'Astrology & Guidance',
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
      imageAlt:
        'Antique brass Sri Yantra geometric plate, compass, and traditional almanac illuminated by a warm oil lamp',
    },
    hi: {
      title: 'व्यापार समस्या – ज्योतिष मार्गदर्शन',
      categoryLabel: 'ज्योतिष एवं मार्गदर्शन',
      shortDescription:
        'UAE के उद्यमियों व व्यवसायियों हेतु ग्रह स्थिति विश्लेषण, शुभ व्यापार मुहूर्त एवं वैदिक उपाय।',
      fullDescription:
        'दुबई जैसे गतिशील व्यावसायिक केंद्र में व्यापार शुरू करने या विस्तार करने के लिए सही रणनीति के साथ अनुकूल समय का होना अत्यंत महत्वपूर्ण है। वैदिक ज्योतिष और मुहूर्त शास्त्र के माध्यम से रश्मिन पंडित व्यवसाय की बाधाओं, साझेदारी अनुकूलता और नए कार्यालय के शुभ आरंभ हेतु मार्गदर्शन प्रदान करते हैं।',
      highlights: [
        'व्यवसाय और आर्थिक चक्रों हेतु उद्यमी कुंडली का विश्लेषण',
        'नई कंपनी पंजीकरण, कार्यालय उद्घाटन या अनुबंध हेतु शुभ मुहूर्त',
        'व्यापारिक साझेदारी के लिए ग्रह अनुकूलता परीक्षण',
        'कार्यस्थल के लिए पारंपरिक वैदिक एवं वास्तु संतुलन सुझाव',
      ],
      idealFor: [
        'दुबई व UAE में नया व्यवसाय या कार्यालय शुरू करने वाले उद्यमी',
        'व्यापार में बार-बार आने वाली बाधाओं या अस्थिरता का समाधान चाहने वाले व्यवसायी',
      ],
      preparationNote:
        'कृपया मुख्य संचालक का जन्म विवरण तथा संभावित उद्घाटन तिथियां या प्रश्न साझा करें।',
      imageAlt:
        'दीपक के प्रकाश में पीतल का श्री यंत्र, दिशा सूचक और पारंपरिक पंचांग',
    },
  },
  {
    id: 'satyanarayan-katha',
    slug: 'satyanarayan-katha',
    category: 'Pooja & Ceremonies',
    image: satyanarayanKathaImg,
    featured: true,
    en: {
      title: 'Satyanarayan Katha',
      categoryLabel: 'Pooja & Ceremonies',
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
      imageAlt:
        'Traditional Satyanarayan Puja altar with brass kalash, mango leaves, coconut, marigolds, and glowing diyas',
    },
    hi: {
      title: 'सत्यनारायण कथा',
      categoryLabel: 'पूजा एवं अनुष्ठान',
      shortDescription:
        'परिवार की सुख-शांति और कृतज्ञता हेतु संपूर्ण वैदिक विधि से भगवान सत्यनारायण पूजा व कथा वाचन।',
      fullDescription:
        'पूर्णिमा, एकादशी, वर्षगांठ या किसी शुभ उपलब्धि के अवसर पर भगवान श्री सत्यनारायण की पूजा व कथा परिवार में सुख, शांति और समृद्धि का संचार करती है। रश्मिन पंडित जी भक्तिभाव और स्पष्ट व्याख्या के साथ पूजा व पांचों अध्यायों का वाचन संपन्न कराते हैं।',
      highlights: [
        'पूर्ण कलश स्थापना, गणेश पूजन एवं नवग्रह आराधना',
        'पावन श्री सत्यनारायण कथा के पांचों अध्यायों का पारंपरिक पाठ',
        'आरती, पंचामृत तथा प्रसाद समर्पण विधि',
        'पूजा सामग्री और परिवार की बैठक व्यवस्था हेतु स्पष्ट निर्देश',
      ],
      idealFor: [
        'नई नौकरी, उपलब्धि या पारिवारिक उत्सव के उपरांत आभार पूजा',
        'दुबई के घरों में मासिक पूर्णिमा या वार्षिक पारिवारिक पूजा',
      ],
      preparationNote:
        'बुकिंग के बाद पंचामृत व सपाद प्रसाद सहित संपूर्ण पूजा सामग्री की सूची प्रदान की जाती है।',
      imageAlt:
        'आम के पत्तों, नारियल, गेंदे के फूलों और पीतल के कलश से सुसज्जित सत्यनारायण पूजा वेदी',
    },
  },
  {
    id: 'marriage-ceremonies',
    slug: 'marriage-functions-wedding-ceremonies',
    category: 'Pooja & Ceremonies',
    image: marriageCeremoniesImg,
    featured: false,
    en: {
      title: 'Marriage Functions & Wedding Ceremonies',
      categoryLabel: 'Pooja & Ceremonies',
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
      imageAlt:
        'Hindu wedding mandap with sacred havan fire, marigold and rose varmala garlands, and brass kalash',
    },
    hi: {
      title: 'विवाह समारोह एवं मांगलिक संस्कार',
      categoryLabel: 'पूजा एवं अनुष्ठान',
      shortDescription:
        'गणेश स्थापना व मंडप मुहूर्त से लेकर सप्तपदी तक गरिमा एवं श्रद्धापूर्वक संपन्न हिंदू विवाह संस्कार।',
      fullDescription:
        'हिंदू विवाह अग्नि और वैदिक मंत्रों के साक्ष्य में दो परिवारों का पावन मिलन है। रश्मिन पंडित दुबई व UAE में विवाह पूर्व एवं मुख्य विवाह संस्कार गरिमा और आत्मीयता के साथ संपन्न कराते हैं—कन्यादान, हवन, मंगल फेरे और सप्तपदी के मंत्रों का अर्थ समझाते हुए सभी अतिथियों को जोड़ते हैं।',
      highlights: [
        'विवाह पूर्व संस्कार: गणेश पूजा, मंडप मुहूर्त, हल्दी एवं ग्रह शांति',
        'अग्नि स्थापना, फेरे और सप्तपदी सहित संपूर्ण वैदिक विवाह संस्कार',
        'अतिथियों एवं परिवार के लिए संस्कृत मंत्रों की हिंदी/अंग्रेज़ी व्याख्या',
        'दुबई व UAE के होटलों और घरों में विवाह व्यवस्था के साथ समन्वय',
      ],
      idealFor: [
        'UAE में आयोजित डेस्टिनेशन वेडिंग एवं पारिवारिक विवाह समारोह',
        'घर पर आयोजित सादगीपूर्ण वैदिक विवाह एवं सगाई अनुष्ठान',
      ],
      preparationNote:
        'शुभ विवाह तिथि, समय-सारणी और पारिवारिक रीति-रिवाजों की पुष्टि हेतु शीघ्र संपर्क करें।',
      imageAlt:
        'प्रज्वलित हवन कुंड, वरमाला और पीतल के कलश से सजा हिंदू विवाह मंडप',
    },
  },
  {
    id: 'ganesh-puja',
    slug: 'ganesh-puja',
    category: 'Pooja & Ceremonies',
    image: ganeshPujaImg,
    featured: true,
    en: {
      title: 'Ganesh Pooja',
      categoryLabel: 'Pooja & Ceremonies',
      shortDescription:
        'Auspicious invocation of Lord Ganesha (Ganpati) to remove obstacles and bless new ventures, festivals, and family occasions.',
      fullDescription:
        'Lord Ganesha is revered as Vighnaharta—the remover of obstacles—and is worshipped at the outset of every sacred undertaking. Whether for Ganesh Chaturthi, a new business launch, vehicle blessing, or household peace, Rashmin Pandit performs authentic Ganesh Pooja with traditional Sankalpa, Atharvashirsha recitation, and Aarti.',
      highlights: [
        'Traditional Sankalpa, Shodashopachara Puja & Sankatnashan stotras',
        'Ganpati Atharvashirsha chanting and sacred Havan option',
        'Ideal for new offices, Diwali/Ganesh Chaturthi, and family beginnings',
      ],
      idealFor: [
        'Opening a new business, shop, or office space in Dubai',
        'Festival celebrations and auspicious family milestones',
      ],
      preparationNote:
        'Can be arranged at residences, offices, or community venues with customized Puja Samagri guidance.',
      imageAlt:
        'Antique brass Lord Ganesha murti surrounded by orange marigold garlands, hibiscus, modak, and glowing diyas',
    },
    hi: {
      title: 'गणेश पूजा',
      categoryLabel: 'पूजा एवं अनुष्ठान',
      shortDescription:
        'विघ्नों के निवारण तथा नए कार्य, त्योहार व पारिवारिक शुभ अवसरों के आशीर्वाद हेतु श्री गणेश पूजा।',
      fullDescription:
        'भगवान श्री गणेश विघ्नहर्ता हैं और प्रत्येक शुभ कार्य के आरंभ में उनकी आराधना की जाती है। गणेश चतुर्थी, नए व्यापार के शुभारंभ, वाहन पूजा या घर की शांति के लिए रश्मिन पंडित जी पारंपरिक संकल्प, षोडशोपचार पूजन, गणपति अथर्वशीर्ष पाठ एवं आरती संपन्न कराते हैं।',
      highlights: [
        'पारंपरिक संकल्प, षोडशोपचार पूजन एवं संकटनाशन गणेश स्तोत्र',
        'श्री गणपति अथर्वशीर्ष पाठ तथा वैकल्पिक हवन विधि',
        'नए कार्यालय, दीपावली/गणेश चतुर्थी व पारिवारिक अवसरों हेतु उत्तम',
      ],
      idealFor: [
        'दुबई में नए व्यवसाय, दुकान या कार्यालय के शुभारंभ हेतु',
        'पर्वों, त्योहारों और घर के मांगलिक अवसरों पर पूजा हेतु',
      ],
      preparationNote:
        'निवास, कार्यालय या सामुदायिक स्थल पर आवश्यकतानुसार पूजा सामग्री सूची के साथ आयोजन संभव।',
      imageAlt:
        'गेंदे के फूलों, गुड़हल, मोदक और दीपकों से सुसज्जित पीतल की श्री गणेश प्रतिमा',
    },
  },
  {
    id: 'car-pooja',
    slug: 'car-pooja',
    category: 'Pooja & Ceremonies',
    image: carPoojaImg,
    featured: false,
    en: {
      title: 'Car Pooja',
      categoryLabel: 'Pooja & Ceremonies',
      shortDescription:
        'Traditional Vahan Pooja for your new car or family vehicle in Dubai, invoking safe journeys and Lord Ganesha’s protection.',
      fullDescription:
        'Bringing home a new car or family vehicle is an exciting occasion. Rashmin Pandit conducts authentic Car Pooja (Vahan Pooja) at your residence, showroom handover, or nearby parking area in Dubai and the UAE—performing Ganpati invocation, Kalash blessings, Swastika/Tilak, coconut and marigold garland rituals for safe, peaceful travels.',
      highlights: [
        'Auspicious Muhurat selection for vehicle delivery or first drive',
        'Ganpati Smaran, Vahan Raksha mantras, Tilak & floral garland blessing',
        'Convenient at-home or showroom parking setup across Dubai & UAE',
      ],
      idealFor: [
        'New personal cars, family SUVs, and company vehicles in the UAE',
        'Blessing your vehicle on Dussehra, Ganesh Chaturthi, or delivery day',
      ],
      preparationNote:
        'Let us know your delivery date and residence/showroom location along with a quick Samagri check.',
      imageAlt:
        'Dark maroon sedan decorated with marigold garland, vermilion tilak, and brass puja thali for Car Pooja',
    },
    hi: {
      title: 'कार पूजा (वाहन पूजा)',
      categoryLabel: 'पूजा एवं अनुष्ठान',
      shortDescription:
        'दुबई में आपकी नई कार या वाहन के सुरक्षित सफर व मंगलमय यात्रा हेतु पारंपरिक वाहन पूजा।',
      fullDescription:
        'नया वाहन घर लाना परिवार के लिए अत्यंत हर्ष का अवसर होता है। रश्मिन पंडित दुबई व UAE में आपके निवास, पार्किंग या शोरूम डिलीवरी के समय शुभ मुहूर्त में गणेश वंदना, तिलक, पुष्प माला, नारियल और वाहन रक्षा मंत्रों के साथ पारंपरिक कार पूजा संपन्न कराते हैं।',
      highlights: [
        'वाहन डिलीवरी और पहली यात्रा के लिए शुभ मुहूर्त चयन',
        'गणपति स्मरण, वाहन रक्षा मंत्र, तिलक और पुष्प अर्पण विधि',
        'दुबई व UAE में घर या शोरूम पार्किंग में सहज आयोजन',
      ],
      idealFor: [
        'UAE में नई कार, पारिवारिक वाहन या व्यावसायिक वाहन लेने पर',
        'दशहरा, धनतेरस या डिलीवरी के शुभ दिन वाहन पूजन हेतु',
      ],
      preparationNote:
        'कृपया डिलीवरी की तिथि व स्थान साझा करें ताकि आवश्यक सामग्री की जानकारी दी जा सके।',
      imageAlt:
        'गेंदे की माला, तिलक और पूजा थाली के साथ सजा नया वाहन कार पूजा के लिए',
    },
  },
  {
    id: 'durga-pooja',
    slug: 'durga-pooja',
    category: 'Pooja & Ceremonies',
    image: durgaPoojaImg,
    featured: false,
    en: {
      title: 'Durga Pooja',
      categoryLabel: 'Pooja & Ceremonies',
      shortDescription:
        'Devotional worship of Maa Durga with Durga Saptashati / Devi Stotra recitation, Kalash Sthapana, and Aarti for strength and peace.',
      fullDescription:
        'Durga Pooja honors Maa Bhagwati as the source of divine strength, protection, and harmony within the household. Performed during Navratri, Fridays, Ashtami, or family milestones in Dubai and the UAE, Rashmin Pandit leads the ritual with Kalash Sthapana, Devi Avahan, Durga Saptashati or Argala Stotram chanting, Bhog offering, and Aarti.',
      highlights: [
        'Kalash Sthapana, Devi Avahan & Shodashopachara Maa Durga Pooja',
        'Durga Saptashati / Devi Kavach & Argala Stotram recitation',
        'Pushpanjali, Kumkum Archana, Bhog & Purnahuti Aarti',
      ],
      idealFor: [
        'Navratri celebrations, Ashtami/Navami pujas, and home blessings in the UAE',
        'Families praying for inner strength, health, and household harmony',
      ],
      preparationNote:
        'A clear list of flowers, red chunri, fruits, and puja samagri is provided in advance.',
      imageAlt:
        'Antique brass Maa Durga murti adorned with hibiscus and marigold garlands, copper kalash, and glowing diyas',
    },
    hi: {
      title: 'दुर्गा पूजा',
      categoryLabel: 'पूजा एवं अनुष्ठान',
      shortDescription:
        'शक्ति, रक्षा और पारिवारिक शांति हेतु कलश स्थापना, दुर्गा स्तोत्र पाठ व आरती सहित पावन माँ दुर्गा पूजा।',
      fullDescription:
        'माँ दुर्गा की आराधना घर में सकारात्मक शक्ति, सुरक्षा और सुख-शांति का संचार करती है। नवरात्रि, अष्टमी, शुक्रवार या किसी विशेष पारिवारिक अवसर पर रश्मिन पंडित दुबई व UAE में कलश स्थापना, देवी आह्वान, दुर्गा सप्तशती/कवच पाठ, भोग एवं आरती के साथ विधिपूर्वक दुर्गा पूजा कराते हैं।',
      highlights: [
        'कलश स्थापना, देवी आह्वान और षोडशोपचार माँ दुर्गा पूजन',
        'दुर्गा सप्तशती, देवी कवच व अर्गला स्तोत्र का पाठ',
        'पुष्पांजलि, कुमकुम अर्चना, भोग एवं भव्य आरती',
      ],
      idealFor: [
        'नवरात्रि, अष्टमी/नवमी पूजा एवं पारिवारिक मंगल कामना हेतु',
        'स्वास्थ्य, साहस और घर की शांति हेतु माँ भगवती की आराधना',
      ],
      preparationNote:
        'पूजा से पूर्व लाल चुनरी, पुष्प, फल और आवश्यक सामग्री की स्पष्ट सूची दी जाती है।',
      imageAlt:
        'गुड़हल व गेंदे के फूलों, तांबे के कलश और दीपकों से सुसज्जित माँ दुर्गा की प्रतिमा',
    },
  },
  {
    id: 'nav-chandi-yagya',
    slug: 'nav-chandi-yagya',
    category: 'Pooja & Ceremonies',
    image: navChandiYagyaImg,
    featured: false,
    en: {
      title: 'Nav Chandi Yagya',
      categoryLabel: 'Pooja & Ceremonies',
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
      imageAlt:
        'Copper and brass Yagya havan kund with sacred ceremonial fire, sruva ladle, kalash, and maroon backdrop',
    },
    hi: {
      title: 'नवचंडी यज्ञ',
      categoryLabel: 'पूजा एवं अनुष्ठान',
      shortDescription:
        'पूर्ण शास्त्रीय विधि एवं भक्तिभाव के साथ माँ दुर्गा का आह्वान, दुर्गा सप्तशती पाठ और वैदिक हवन।',
      fullDescription:
        'नवचंडी यज्ञ माँ भगवती दुर्गा को समर्पित एक अत्यंत पावन वैदिक अनुष्ठान है, जो आध्यात्मिक शक्ति, रक्षा और पारिवारिक शांति प्रदान करता है। शास्त्रीय विधि से कलश स्थापना, दुर्गा सप्तशती पाठ, हवन कुंड में आहुति तथा पूर्णाहुति के साथ यह यज्ञ संपन्न होता है।',
      highlights: [
        'शास्त्रीय संकल्प, देवी आह्वान और दुर्गा सप्तशती का विधिपूर्वक पाठ',
        'हवन कुंड में वैदिक आहुतियाँ, पूर्णाहुति और आरती',
        'नवरात्रि अथवा अन्य शुभ मुहूर्त तिथियों पर आयोजन',
        'UAE में घर या सामुदायिक स्थल पर आयोजन हेतु संपूर्ण योजना सहायता',
      ],
      idealFor: [
        'माँ दुर्गा की कृपा, सुरक्षा, शांति और आध्यात्मिक उन्नति चाहने वाले परिवार',
        'नवरात्रि या विशेष पारिवारिक संकल्प पूर्ति हेतु',
      ],
      preparationNote:
        'यह एक विस्तृत अनुष्ठान है, अतः मुहूर्त, स्थान की अग्नि-सुरक्षा अनुमति व सामग्री हेतु पहले से संपर्क करें।',
      imageAlt:
        'तांबे के कलश, स्रुवा और पवित्र अग्नि के साथ पारंपरिक नवचंडी यज्ञ हवन कुंड',
    },
  },
  {
    id: 'gruh-pravesh',
    slug: 'gruh-pravesh-puja',
    category: 'Pooja & Ceremonies',
    image: gruhPraveshImg,
    featured: true,
    en: {
      title: 'Gruh Pravesh Puja',
      categoryLabel: 'Pooja & Ceremonies',
      shortDescription:
        'Traditional Hindu housewarming ceremony to purify and bless your new villa or apartment in Dubai with positive energy.',
      fullDescription:
        'Stepping into a new home is one of life’s most cherished milestones. Rashmin Pandit conducts complete Gruh Pravesh ceremonies—including Dwar Puja, Kalash Sthapana, Navagraha Shanti, and sacred Havan—welcoming prosperity, peace, and harmony into apartments and villas across Dubai and the UAE.',
      highlights: [
        'Auspicious Gruh Pravesh Muhurat selection based on Panchang',
        'Dwar Puja (threshold worship), Kalash Sthapana & Ganesh Pooja',
        'Vastu & Navagraha Shanti with Havan (or smokeless alternative where required by building rules)',
        'Warm family guidance for boiling milk and first-entry traditions',
      ],
      idealFor: [
        'Families moving into a newly purchased or rented apartment or villa in the UAE',
        'Blessing renovated living spaces before moving in',
      ],
      preparationNote:
        'Let us know whether your residence permits a traditional Havan or requires a building-friendly smokeless ritual setup.',
      imageAlt:
        'Auspicious home doorway with mango leaf and marigold toran, brass kalash on rice, and glowing diyas',
    },
    hi: {
      title: 'गृह प्रवेश पूजा',
      categoryLabel: 'पूजा एवं अनुष्ठान',
      shortDescription:
        'दुबई में आपके नए विला या अपार्टमेंट को सकारात्मक ऊर्जा व सुख-समृद्धि से भरने हेतु पारंपरिक गृह प्रवेश पूजा।',
      fullDescription:
        'नए घर में प्रवेश करना जीवन के सबसे सुखद क्षणों में से एक है। रश्मिन पंडित दुबई व UAE के अपार्टमेंट और विला में शुभ मुहूर्त के अनुसार द्वार पूजा, कलश स्थापना, नवग्रह शांति तथा हवन सहित संपूर्ण गृह प्रवेश पूजा विधिपूर्वक संपन्न कराते हैं।',
      highlights: [
        'पंचांग के अनुसार शुभ गृह प्रवेश मुहूर्त का चयन',
        'द्वार पूजा, कलश स्थापना एवं श्री गणेश पूजन',
        'वास्तु व नवग्रह शांति (बिल्डिंग नियमों के अनुसार हवन अथवा धूम्ररहित विकल्प)',
        'प्रथम प्रवेश और दूध उबालने की पारंपरिक विधि का मार्गदर्शन',
      ],
      idealFor: [
        'UAE में नए खरीदे या किराए के अपार्टमेंट/विला में प्रवेश करने वाले परिवार',
        'नवीनीकरण (Renovation) के बाद घर की शुद्धि और शांति हेतु',
      ],
      preparationNote:
        'कृपया बताएं कि आपके भवन में पारंपरिक हवन की अनुमति है या धूम्ररहित पूजा व्यवस्था आवश्यक है।',
      imageAlt:
        'आम के पत्तों के तोरण, चावल पर रखे पीतल के कलश और दीपकों से सजा मंगलमय गृह प्रवेश द्वार',
    },
  },
  {
    id: 'vastu-puja',
    slug: 'vastu-puja',
    category: 'Pooja & Ceremonies',
    image: vastuPujaImg,
    featured: false,
    en: {
      title: 'Vastu Puja',
      categoryLabel: 'Pooja & Ceremonies',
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
      imageAlt:
        'Etched brass Vastu Purusha Mandala plate, antique compass, copper kalash, quartz crystal, and lit diya',
    },
    hi: {
      title: 'वास्तु पूजा',
      categoryLabel: 'पूजा एवं अनुष्ठान',
      shortDescription:
        'आवासीय एवं व्यावसायिक स्थलों की दिशा शुद्धि और संतुलन हेतु पवित्र वास्तु पुरुष पूजन व मार्गदर्शन।',
      fullDescription:
        'वास्तु पूजा निवास और कार्यस्थल में सकारात्मक ऊर्जा, शांति व संतुलन स्थापित करने के लिए वास्तु पुरुष और दिशाओं के देवताओं की आराधना है। दुबई में विला, अपार्टमेंट या कार्यालय में बिना किसी तोड़-फोड़ के व्यावहारिक वास्तु संतुलन और पूजा विधि संपन्न की जाती है।',
      highlights: [
        'वास्तु पुरुष मंडल स्थापना एवं दसों दिशाओं की शांति प्रार्थना',
        'नवग्रह शांति मंत्र एवं ऊर्जा संतुलन अनुष्ठान',
        'UAE के घरों और कार्यालयों के लिए बिना तोड़-फोड़ वाले व्यावहारिक वास्तु उपाय',
      ],
      idealFor: [
        'दुबई व UAE के विला, अपार्टमेंट, कार्यालय व व्यावसायिक प्रतिष्ठान',
        'संपत्ति में प्रवेश से पहले या बाद में वास्तु दोष निवारण हेतु',
      ],
      preparationNote:
        'घर या कार्यालय का साधारण फ्लोर प्लान और दिशा की जानकारी साझा करने से सटीक मार्गदर्शन मिलता है।',
      imageAlt:
        'पीतल का वास्तु पुरुष मंडल, दिशा सूचक यंत्र, तांबे का कलश और प्रज्वलित दीपक',
    },
  },
  {
    id: 'office-pooja',
    slug: 'office-pooja',
    category: 'Pooja & Ceremonies',
    image: officePoojaImg,
    featured: true,
    en: {
      title: 'Office Pooja',
      categoryLabel: 'Pooja & Ceremonies',
      shortDescription:
        'Auspicious workplace, shop, and corporate opening ceremony invoking clarity, harmony, and steady prosperity.',
      fullDescription:
        'Starting a new office, clinic, showroom, or commercial venture in Dubai is a meaningful milestone. Rashmin Pandit conducts dignified Office Pooja ceremonies—featuring Ganesh Sthapana, Kalash Puja, Lakshmi-Kubera invocation, and Vastu Shanti—scheduled at a favorable Shubh Muhurat and adapted cleanly to commercial building guidelines.',
      highlights: [
        'Shubh Muhurat selection for office opening, handover, or expansion',
        'Ganesh Pooja, Kalash Sthapana, Navagraha & Lakshmi-Kubera blessings',
        'Building-friendly, smoke-free ceremonial arrangements for UAE commercial towers',
        'Warm guidance for business owners, partners, and team members',
      ],
      idealFor: [
        'New offices, retail stores, clinics, and commercial spaces across Dubai & the UAE',
        'Annual Diwali Chopda Pujan or office milestone blessings',
      ],
      preparationNote:
        'Please let us know your office emirate, building management rules, and preferred morning or afternoon Muhurat window.',
      imageAlt:
        'Executive wooden table prepared for Office Pooja with brass Ganesha murti, copper kalash, marigold garlands, and lit diya',
    },
    hi: {
      title: 'ऑफिस पूजा (कार्यालय शुभारंभ)',
      categoryLabel: 'पूजा एवं अनुष्ठान',
      shortDescription:
        'नए कार्यालय, दुकान या व्यावसायिक प्रतिष्ठान के शुभारंभ व सुख-समृद्धि हेतु शुभ ऑफिस पूजा।',
      fullDescription:
        'दुबई में नया कार्यालय, शोरूम, क्लिनिक या व्यापार आरंभ करना एक महत्वपूर्ण उपलब्धि है। रश्मिन पंडित जी शुभ मुहूर्त में गणपति स्थापना, कलश पूजन, लक्ष्मी-कुबेर आराधना व वास्तु शांति सहित गरिमामयी ऑफिस पूजा संपन्न कराते हैं—जो कमर्शियल बिल्डिंग नियमों के पूर्ण अनुकूल होती है।',
      highlights: [
        'कार्यालय उद्घाटन, हैंडओवर या विस्तार हेतु शुभ मुहूर्त चयन',
        'गणेश पूजा, कलश स्थापना, नवग्रह एवं लक्ष्मी-कुबेर आशीर्वाद',
        'UAE के कमर्शियल टावरों के अनुकूल धूम्ररहित (Smoke-free) पूजा व्यवस्था',
        'व्यापार स्वामियों, साझेदारों व टीम के सदस्यों की सहभागिता सहित विधि',
      ],
      idealFor: [
        'दुबई और संपूर्ण UAE में नए कार्यालय, दुकान, क्लिनिक व व्यावसायिक स्थल',
        'दीपावली चोपड़ा पूजन एवं वार्षिक व्यवसाय शुभारंभ अवसर',
      ],
      preparationNote:
        'कृपया अपने कार्यालय का क्षेत्र, बिल्डिंग के नियम तथा पसंदीदा समय साझा करें।',
      imageAlt:
        'पीतल की श्री गणेश प्रतिमा, तांबे के कलश, गेंदे की माला और दीपक से सजी ऑफिस पूजा वेदी',
    },
  },
];

function mapService(base: ServiceBase, lang: Language): ServiceItem {
  const loc = base[lang];
  return {
    id: base.id,
    slug: base.slug,
    category: base.category,
    image: base.image,
    featured: base.featured,
    ...loc,
  };
}

export const servicesData: ServiceItem[] = servicesBase.map((s) => mapService(s, 'en'));

export function getLocalizedServices(lang: Language): ServiceItem[] {
  return servicesBase.map((s) => mapService(s, lang));
}

export function getServiceBySlug(slug: string, lang: Language = 'en'): ServiceItem | undefined {
  const found = servicesBase.find((service) => service.slug === slug);
  return found ? mapService(found, lang) : undefined;
}
