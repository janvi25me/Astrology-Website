import { Language } from '../context/LanguageContext';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqsEn: FAQItem[] = [
  {
    id: 'booking-uae',
    question: 'Which areas in Dubai and the UAE do you serve for pooja ceremonies?',
    answer:
      'Rashmin Pandit conducts traditional Hindu poojas, havans, and religious ceremonies across Dubai as well as Abu Dhabi, Sharjah, Ajman, and neighboring Emirates by prior appointment. Astrology and Kundali consultations are available both in person and online.',
  },
  {
    id: 'birth-details',
    question: 'What details are needed for a Vedic Astrology or Kundali Milan consultation?',
    answer:
      'Please keep your date of birth, exact time of birth, and place of birth ready for accurate Janma Kundali preparation. For Marriage Matching (Kundali Milan), the birth details of both the prospective bride and groom are required.',
  },
  {
    id: 'puja-samagri',
    question: 'How are Puja Samagri and ceremonial preparations handled?',
    answer:
      'Once your ceremony date and Muhurat are finalized, JAHNAVI Astrology provides a clear, itemized Puja Samagri checklist tailored to your ritual—and can advise on sourcing authentic items locally in Dubai or arranging complete ritual setups upon request.',
  },
  {
    id: 'online-consultation',
    question: 'Can I book an online Vedic astrology consultation from anywhere in the UAE or abroad?',
    answer:
      'Yes. Private phone and video consultations are available for clients in Dubai, across the UAE, and internationally. You can request an appointment via phone, WhatsApp, or the contact form.',
  },
  {
    id: 'languages',
    question: 'In which languages are consultations and ceremonies explained?',
    answer:
      'While Vedic mantras and rituals are recited in traditional Sanskrit, explanations, Muhurat guidance, and astrology consultations can be conducted comfortably in Hindi and English so families and younger generations understand the significance of every step.',
  },
  {
    id: 'advance-booking',
    question: 'How far in advance should we book for Gruh Pravesh, Wedding Ceremonies, or Nav Chandi Yagya?',
    answer:
      'We recommend reaching out early—especially when selecting an auspicious Muhurat for Gruh Pravesh, weddings, or major yagyas—so sufficient time is available for panchang alignment and thoughtful preparation.',
  },
];

const faqsHi: FAQItem[] = [
  {
    id: 'booking-uae',
    question: 'दुबई और UAE के किन क्षेत्रों में पूजा व धार्मिक अनुष्ठान कराए जाते हैं?',
    answer:
      'रश्मिन पंडित पूर्व अपॉइंटमेंट के अनुसार दुबई के साथ-साथ अबू धाबी, शारजाह, अजमान और अन्य अमीरात में पारंपरिक हिंदू पूजा, हवन व धार्मिक अनुष्ठान संपन्न कराते हैं। ज्योतिष एवं कुंडली परामर्श व्यक्तिगत रूप से और ऑनलाइन दोनों माध्यमों से उपलब्ध हैं।',
  },
  {
    id: 'birth-details',
    question: 'वैदिक ज्योतिष या कुंडली मिलान के लिए किन जन्म विवरणों की आवश्यकता होती है?',
    answer:
      'सटीक जन्म कुंडली तैयार करने के लिए कृपया अपनी जन्म तिथि, जन्म का सटीक समय और जन्म स्थान तैयार रखें। विवाह मिलान (कुंडली मिलान) के लिए वर और वधू दोनों के जन्म विवरण आवश्यक होते हैं।',
  },
  {
    id: 'puja-samagri',
    question: 'पूजा सामग्री और अनुष्ठान की तैयारी कैसे की जाती है?',
    answer:
      'आपकी पूजा की तिथि और शुभ मुहूर्त तय होने के बाद, जाह्नवी ज्योतिष द्वारा अनुष्ठान के अनुसार पूरी पूजा सामग्री की सूची दी जाती है—और दुबई में सामग्री प्राप्त करने या संपूर्ण व्यवस्था में मार्गदर्शन भी प्रदान किया जाता है।',
  },
  {
    id: 'online-consultation',
    question: 'क्या UAE के किसी भी शहर या विदेश से ऑनलाइन ज्योतिष परामर्श लिया जा सकता है?',
    answer:
      'जी हाँ। दुबई, संपूर्ण UAE और अंतरराष्ट्रीय ग्राहकों के लिए फ़ोन व वीडियो कॉल के माध्यम से निजी परामर्श उपलब्ध है। आप कॉल, व्हाट्सएप या संपर्क फ़ॉर्म द्वारा समय बुक कर सकते हैं।',
  },
  {
    id: 'languages',
    question: 'परामर्श और पूजा विधि किन भाषाओं में समझाई जाती है?',
    answer:
      'वैदिक मंत्रोच्चार पारंपरिक संस्कृत में होता है, जबकि पूजा की विधि, शुभ मुहूर्त और ज्योतिष परामर्श हिंदी व अंग्रेज़ी दोनों में सहजता से समझाया जाता है ताकि परिवार के सभी सदस्य हर चरण का महत्व जान सकें।',
  },
  {
    id: 'advance-booking',
    question: 'गृह प्रवेश, विवाह संस्कार या नवचंडी यज्ञ की बुकिंग कितने समय पहले करनी चाहिए?',
    answer:
      'विशेष रूप से गृह प्रवेश, विवाह या बड़े यज्ञों के लिए शुभ मुहूर्त चयन हेतु पहले से संपर्क करना उत्तम रहता है, जिससे पंचांग मिलान और आवश्यक तैयारी के लिए पर्याप्त समय मिल सके।',
  },
];

export const faqsData = faqsEn;

export function getLocalizedFaqs(lang: Language): FAQItem[] {
  return lang === 'hi' ? faqsHi : faqsEn;
}
