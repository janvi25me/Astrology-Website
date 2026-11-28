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
import { servicesData } from '../data/services';
import { testimonialsData } from '../data/testimonials';
import { faqsData } from '../data/faqs';
import { siteConfig } from '../config/siteConfig';
import { usePageSEO } from '../utils/seo';
import marriageMatchingImg from '../assets/images/service-marriage-matching.jpg';
import gruhPraveshImg from '../assets/images/service-gruh-pravesh.jpg';

const whyChoosePillars = [
  {
    icon: BookOpen,
    title: 'Authentic Vedic Vidhi',
    description:
      'Every consultation and ceremony adheres respectfully to classical Jyotish principles and traditional Sanskrit scriptures.',
  },
  {
    icon: HeartHandshake,
    title: 'Personal & Compassionate Care',
    description:
      'Guidance is tailored to your family’s customs, life questions, and spiritual comfort with unhurried attention.',
  },
  {
    icon: Compass,
    title: 'Serving Dubai & All UAE',
    description:
      'Convenient home, villa, and venue visits across the Emirates alongside private online consultations.',
  },
  {
    icon: ShieldCheck,
    title: 'Clarity & Confidentiality',
    description:
      'Honest, practical guidance with complete privacy around personal charts, family matters, and business decisions.',
  },
];

export function HomePage() {
  usePageSEO({
    title: 'JAHNAVI Astrology | Vedic Astrology & Hindu Pooja Services in Dubai, UAE',
    description:
      'Divine Guidance. Sacred Traditions. Peaceful Beginnings. Authentic Vedic Astrology, Kundali Milan, and Hindu religious ceremonies by Rashmin Pandit in Dubai, UAE.',
    path: '/',
  });

  const prefersReducedMotion = useReducedMotion();
  const featuredServices = servicesData.filter((s) => s.featured).slice(0, 6);
  const astrologyServices = servicesData.filter(
    (s) => s.category === 'Astrology & Guidance',
  );
  const poojaServices = servicesData.filter(
    (s) => s.category === 'Pooja & Ceremonies',
  );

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
                    Guiding Practitioner
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory">
                    {siteConfig.brand.practitionerName}
                  </h2>
                  <p className="text-sm text-gold-light/90 font-medium">
                    {siteConfig.brand.practitionerRole}
                  </p>
                  <p className="text-sm text-ivory/80 leading-relaxed pt-2">
                    Dedicated to preserving sacred Sanatan traditions and offering
                    thoughtful Vedic Jyotish counsel for households and enterprises in
                    Dubai and across the UAE.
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
                eyebrow="About JAHNAVI Astrology"
                title="Rooted in Tradition. Dedicated to Your Peace of Mind."
                align="left"
              />
              <p className="text-base sm:text-[1.05rem] text-charcoal-muted leading-relaxed">
                At <strong className="text-maroon font-semibold">{siteConfig.brand.name}</strong>,
                every consultation and sacred ritual is approached with reverence, clarity,
                and respect for your family’s heritage. Whether you are seeking insight
                through a Janma Kundali reading or preparing to sanctify a new residence in
                Dubai, {siteConfig.brand.practitionerName} provides calm, traditional
                guidance tailored to your journey.
              </p>
              <p className="text-base text-charcoal-muted leading-relaxed">
                From auspicious Muhurat selection and Kundali Milan to serene home poojas
                and ceremonial havans, our focus is creating meaningful spiritual
                foundations without unnecessary complexity.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory border border-gold/40 hover:bg-burgundy transition-colors"
                >
                  <span>Meet {siteConfig.brand.practitionerName}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-maroon transition-colors"
                >
                  <span>Request an Appointment</span>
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
            eyebrow="Sacred Offerings"
            title="Featured Services"
            subtitle="Thoughtful Vedic astrology counsel and traditional Hindu religious ceremonies performed with authenticity across Dubai and the UAE."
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
              <span>View All 9 Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose JAHNAVI Astrology */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Commitment"
            title={`Why Choose ${siteConfig.brand.name}`}
            subtitle="Sincere spiritual guidance grounded in Vedic tradition, personal attention, and respect for families living in the UAE."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoosePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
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
                eyebrow="Jyotish & Compatibility"
                title="Vedic Astrology & Marriage Matching"
                subtitle="Insightful birth-chart interpretation and Kundali Milan to help individuals, couples, and business leaders move forward with clarity."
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
                    <span>In-Person &amp; Online Consultations</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ivory/80">
                    Available for Dubai residents and families across the UAE &amp; abroad
                    by appointment.
                  </p>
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
                eyebrow="Sacred Rituals & Sanskars"
                title="Religious Ceremonies & Pooja Services"
                subtitle="From joyful housewarmings and Satyanarayan Katha to Vivah Sanskar and Nav Chandi Yagya, conducted with complete devotion."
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
                  <span>Explore Ceremonial Details</span>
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
            eyebrow="Client Reflections"
            title="Testimonials"
            subtitle="Sample placeholder layout ready for verified client feedback. We publish real client reviews only with explicit permission."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialsData.slice(0, 3).map((item, idx) => (
              <TestimonialCard key={item.id} testimonial={item} index={idx} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy hover:text-maroon transition-colors"
            >
              <span>View Testimonials &amp; Google Reviews Info</span>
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
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            subtitle="Helpful details on scheduling Vedic consultations, preparing Kundali information, and arranging Hindu rituals across Dubai & the UAE."
            className="mb-12"
          />

          <FAQAccordion items={faqsData} />
        </div>
      </section>
    </PageTransition>
  );
}
