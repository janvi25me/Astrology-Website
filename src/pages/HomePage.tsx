import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  HeartHandshake,
  Flame,
  ShieldCheck,
  Compass,
  Clock,
  BookOpen,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { CallToAction } from '../components/CallToAction';
import { PageTransition } from '../components/PageTransition';
import { getLocalizedServices } from '../data/services';
import { getLocalizedTestimonials } from '../data/testimonials';
import { getLocalizedFaqs } from '../data/faqs';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { usePageSEO } from '../utils/seo';
import marriageMatchingImg from '../assets/images/service-marriage-matching.jpg';
import gruhPraveshImg from '../assets/images/service-gruh-pravesh.jpg';

const pillarIcons = [BookOpen, HeartHandshake, Compass, ShieldCheck];

export function HomePage() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  usePageSEO({
    title:
      lang === 'hi'
        ? 'जाह्नवी ज्योतिष | दुबई एवं UAE में वैदिक ज्योतिष एवं हिंदू पूजा सेवाएं'
        : 'JAHNAVI Astrology | Vedic Astrology & Hindu Pooja Services in Dubai, UAE',
    description:
      lang === 'hi'
        ? 'दिव्य मार्गदर्शन। पवित्र परंपराएं। मंगलमय शुरुआत। दुबई एवं UAE में रश्मिन पंडित द्वारा वैदिक ज्योतिष, कुंडली मिलान और हिंदू धार्मिक अनुष्ठान।'
        : 'Divine Guidance. Sacred Traditions. Peaceful Beginnings. Authentic Vedic Astrology, Kundali Milan, and Hindu religious ceremonies by Rashmin Pandit in Dubai, UAE.',
    path: '/',
  });

  const prefersReducedMotion = useReducedMotion();
  const localizedServices = getLocalizedServices(lang);
  const featuredServices = localizedServices.filter((s) => s.featured).slice(0, 6);
  const astrologyServices = localizedServices.filter(
    (s) => s.category === 'Astrology & Guidance',
  );
  const poojaServices = localizedServices.filter(
    (s) => s.category === 'Pooja & Ceremonies',
  );
  const localizedTestimonials = getLocalizedTestimonials(lang);
  const localizedFaqs = getLocalizedFaqs(lang);

  return (
    <PageTransition>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Short Introduction to Rashmin Pandit */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl bg-maroon-radial p-8 sm:p-10 text-ivory border border-gold/45 shadow-lg overflow-hidden">
                <div
                  className="bg-mandala-pattern absolute inset-0 opacity-30"
                  aria-hidden="true"
                />
                <div className="relative space-y-4 text-center sm:text-left">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/50 bg-maroon-deep/70 text-gold">
                    <Sparkles className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {t.home.introCardEyebrow}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory">
                    {t.brand.practitionerName}
                  </h2>
                  <p className="text-sm text-gold-light/90 font-medium">
                    {t.brand.practitionerRole}
                  </p>
                  <p className="text-sm text-ivory/80 leading-relaxed pt-2">
                    {t.home.introCardText}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-5"
            >
              <SectionHeading
                eyebrow={t.home.introEyebrow}
                title={t.home.introTitle}
                align="left"
              />
              <p className="text-base sm:text-[1.05rem] text-charcoal-muted leading-relaxed">
                <strong className="text-maroon font-semibold">{t.brand.name}</strong>{' '}
                {t.home.introBody1}
              </p>
              <p className="text-base text-charcoal-muted leading-relaxed">
                {t.home.introBody2}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory border border-gold/40 hover:bg-burgundy transition-colors"
                >
                  <span>{t.home.meetPractitioner}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-maroon transition-colors"
                >
                  <span>{t.home.requestAppointment}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Featured Services */}
      <section className="py-16 sm:py-20 bg-ivory-warm/55 border-y border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.home.featuredEyebrow}
            title={t.home.featuredTitle}
            subtitle={t.home.featuredSubtitle}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-maroon bg-transparent px-7 py-3.5 text-sm sm:text-base font-semibold text-maroon hover:bg-maroon hover:text-ivory transition-colors"
            >
              <span>{t.home.viewAllServices}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose JAHNAVI Astrology */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.home.whyEyebrow}
            title={t.home.whyTitle}
            subtitle={t.home.whySubtitle}
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.home.whyPillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? BookOpen;
              return (
                <motion.div
                  key={pillar.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl bg-ivory-soft border border-gold/35 p-6 shadow-sm hover:border-gold transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-maroon text-gold-light border border-gold/40 mb-5">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-maroon">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-charcoal-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Dedicated Astrology & Marriage Matching Section */}
      <section className="py-16 sm:py-20 bg-maroon-deep text-ivory relative overflow-hidden">
        <div className="bg-mandala-pattern absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow={t.home.astroEyebrow}
                title={t.home.astroTitle}
                subtitle={t.home.astroSubtitle}
                align="left"
                theme="dark"
              />

              <div className="space-y-4">
                {astrologyServices.map((item) => (
                  <Link
                    key={item.id}
                    to={`/services/${item.slug}`}
                    className="group block rounded-2xl border border-gold/30 bg-maroon/55 p-5 hover:border-gold/70 hover:bg-maroon/80 transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-gold-light group-hover:text-ivory transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-ivory/80 leading-relaxed">
                          {item.shortDescription}
                        </p>
                      </div>
                      <ArrowRight
                        className="h-5 w-5 text-gold shrink-0 mt-1 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-gold/45 shadow-2xl aspect-[4/3]">
                <img
                  src={marriageMatchingImg}
                  alt="Traditional parchment kundali scrolls tied with sacred mauli thread for marriage matching"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-maroon-deep/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-maroon-deep/85 backdrop-blur-sm border border-gold/35 p-4 text-sm text-ivory/90">
                  <div className="flex items-center gap-2 text-gold-light font-semibold mb-1">
                    <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>{t.home.astroCardBadge}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ivory/80">{t.home.astroCardNote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Religious Ceremonies & Pooja Services Section */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden border border-gold/40 shadow-lg aspect-[4/3]">
                <img
                  src={gruhPraveshImg}
                  alt="Traditional Hindu Gruh Pravesh doorway with mango leaf toran, brass kalash, and diyas"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <SectionHeading
                eyebrow={t.home.poojaEyebrow}
                title={t.home.poojaTitle}
                subtitle={t.home.poojaSubtitle}
                align="left"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {poojaServices.map((pooja) => (
                  <Link
                    key={pooja.id}
                    to={`/services/${pooja.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-gold/35 bg-ivory-soft px-4 py-3.5 hover:border-maroon hover:bg-ivory-warm/70 transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Flame
                        className="h-4 w-4 text-burgundy shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-serif text-lg font-semibold text-maroon truncate">
                        {pooja.title}
                      </span>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-gold-dark shrink-0 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory border border-gold/40 hover:bg-burgundy transition-colors"
                >
                  <span>{t.home.exploreCeremonial}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials Preview */}
      <section className="py-16 sm:py-20 bg-ivory-warm/50 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.home.testimonialsEyebrow}
            title={t.home.testimonialsTitle}
            subtitle={t.home.testimonialsSubtitle}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {localizedTestimonials.slice(0, 3).map((item, idx) => (
              <TestimonialCard key={item.id} testimonial={item} index={idx} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy hover:text-maroon transition-colors"
            >
              <span>{t.home.viewTestimonials}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Call To Action Banner */}
      <CallToAction />

      {/* 9. FAQ Section */}
      <section className="py-16 sm:py-20 bg-ivory-warm/40 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.home.faqEyebrow}
            title={t.home.faqTitle}
            subtitle={t.home.faqSubtitle}
            className="mb-12"
          />

          <FAQAccordion items={localizedFaqs} />
        </div>
      </section>
    </PageTransition>
  );
}
