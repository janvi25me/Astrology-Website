import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  BookOpen,
  HeartHandshake,
  Compass,
  Phone,
  MessageCircle,
  UserCheck,
  ArrowRight,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { CallToAction } from '../components/CallToAction';
import { siteConfig, getPhoneHref, getWhatsAppHref } from '../config/siteConfig';
import { usePageSEO } from '../utils/seo';

const principles = [
  {
    icon: BookOpen,
    title: 'Faithful to Vedic Tradition',
    description:
      'Consultations and rituals follow traditional Panchang, Jyotish Shastra, and Sanskrit scriptural procedures without shortcuts.',
  },
  {
    icon: HeartHandshake,
    title: 'Respectful & Accessible Explanations',
    description:
      'Every mantra, ritual gesture, and planetary reading is explained clearly so elders and younger family members alike feel included.',
  },
  {
    icon: Compass,
    title: 'Harmonious Living in the UAE',
    description:
      'Thoughtful guidance adapted respectfully to life in Dubai and the UAE—including apartment-friendly pooja arrangements and modern work schedules.',
  },
];

export function AboutPage() {
  usePageSEO({
    title: `About ${siteConfig.brand.practitionerName} | ${siteConfig.brand.name}`,
    description: `Learn about ${siteConfig.brand.name} and ${siteConfig.brand.practitionerName}—offering authentic Vedic astrology consultations and Hindu religious ceremonies across Dubai and the UAE.`,
    path: '/about',
  });

  const prefersReducedMotion = useReducedMotion();

  return (
    <PageTransition>
      {/* Page Hero Banner */}
      <section className="bg-maroon-radial text-ivory py-16 sm:py-20 border-b border-gold/35 relative overflow-hidden">
        <div className="bg-mandala-pattern absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
            About Us
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            {siteConfig.brand.name} &amp; {siteConfig.brand.practitionerName}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-ivory/85 leading-relaxed">
            {siteConfig.brand.category} &mdash; thoughtfully serving families and
            businesses in Dubai and across the United Arab Emirates.
          </p>
        </div>
      </section>

      {/* Profile & Portrait Placeholder Section */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Portrait Placeholder */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl border-2 border-gold/55 bg-ivory-soft p-5 shadow-lg">
                <div className="aspect-[4/5] w-full rounded-2xl bg-maroon-radial border border-gold/40 flex flex-col items-center justify-center p-8 text-center text-ivory relative overflow-hidden">
                  <div
                    className="bg-mandala-pattern absolute inset-0 opacity-30"
                    aria-hidden="true"
                  />
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold/70 bg-maroon-deep/75 text-gold mb-5 shadow-md">
                      <UserCheck className="h-10 w-10" aria-hidden="true" />
                    </div>
                    <p className="font-serif text-2xl sm:text-3xl font-semibold text-ivory">
                      {siteConfig.brand.practitionerName}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                      {siteConfig.brand.practitionerRole}
                    </p>
                    <div className="mt-6 rounded-xl border border-gold/35 bg-maroon-deep/70 px-4 py-3 text-xs text-ivory/80 max-w-xs">
                      <strong>Portrait Placeholder:</strong> Replace this frame with an
                      official photograph of {siteConfig.brand.practitionerName} when
                      provided.
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Editable Biography & Introduction */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-7 space-y-5"
            >
              <SectionHeading
                eyebrow="Practitioner Profile"
                title={`Namaste from ${siteConfig.brand.practitionerName}`}
                align="left"
              />

              <p className="text-base sm:text-[1.05rem] text-charcoal-muted leading-relaxed">
                <strong className="text-maroon font-semibold">{siteConfig.brand.name}</strong>{' '}
                was established to offer residents across Dubai and the UAE a trusted,
                dignified space for traditional Vedic Astrology, Kundali Milan, and sacred
                Hindu religious ceremonies.
              </p>

              <p className="text-base text-charcoal-muted leading-relaxed">
                Whether guiding individuals through important life decisions via birth-chart
                analysis or leading a family’s Gruh Pravesh, Satyanarayan Katha, Ganesh Puja,
                Nav Chandi Yagya, or wedding ceremony, {siteConfig.brand.practitionerName}{' '}
                brings devotion, patience, and clarity to every occasion.
              </p>

              <div className="rounded-2xl border border-gold/40 bg-ivory-warm/70 p-5 text-sm text-charcoal space-y-2">
                <p className="font-semibold text-maroon flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-burgundy" aria-hidden="true" />
                  <span>Editable Profile Section</span>
                </p>
                <p className="text-charcoal-muted leading-relaxed">
                  Personal lineage, academic background, spiritual training, and regional
                  language preferences for {siteConfig.brand.practitionerName} can be
                  added directly here once confirmed—keeping every detail accurate and
                  authentic.
                </p>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory border border-gold/40 hover:bg-burgundy transition-colors"
                >
                  <span>Contact {siteConfig.brand.practitionerName}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-ivory-soft px-5 py-3 text-sm font-semibold text-maroon hover:bg-ivory-warm transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#1F7A4D]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-ivory-soft px-5 py-3 text-sm font-semibold text-maroon hover:bg-ivory-warm transition-colors"
                >
                  <Phone className="h-4 w-4 text-burgundy" aria-hidden="true" />
                  <span>Call {siteConfig.contact.phone.display}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy & Importance of Vedic Traditions */}
      <section className="py-16 sm:py-20 bg-ivory-warm/50 border-y border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Philosophy, Vedic Traditions & Personal Care"
            subtitle="Astrology and sacred rituals are meant to illuminate, steady, and uplift—offering peaceful beginnings for every stage of life."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl bg-ivory-soft border border-gold/35 p-7 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-maroon text-gold-light border border-gold/40 mb-5">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-maroon">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[0.95rem] text-charcoal-muted leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CallToAction
        title={`Connect with ${siteConfig.brand.practitionerName} in Dubai`}
        description="Whether you wish to schedule a personal Kundali reading, Marriage Matching review, or an upcoming family pooja in the UAE, we are honored to assist."
      />
    </PageTransition>
  );
}
