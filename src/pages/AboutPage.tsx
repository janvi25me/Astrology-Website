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
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { usePageSEO } from '../utils/seo';

const principleIcons = [BookOpen, HeartHandshake, Compass];

export function AboutPage() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  usePageSEO({
    title: `${t.about.eyebrow} — ${t.brand.practitionerName} | ${t.brand.name}`,
    description: t.about.subtitle,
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
            {t.about.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            {t.about.title}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-ivory/85 leading-relaxed">
            {t.about.subtitle}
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
                      {t.brand.practitionerName}
                    </p>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                      {t.brand.practitionerRole}
                    </p>
                    <div className="mt-6 rounded-xl border border-gold/35 bg-maroon-deep/70 px-4 py-3 text-xs text-ivory/80 max-w-xs">
                      <strong>{t.about.portraitLabel}</strong> {t.about.portraitNote}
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
                eyebrow={t.about.profileEyebrow}
                title={t.about.profileTitle}
                align="left"
              />

              <p className="text-base sm:text-[1.05rem] text-charcoal-muted leading-relaxed">
                <strong className="text-maroon font-semibold">{t.brand.name}</strong>{' '}
                {t.about.bio1}
              </p>

              <p className="text-base text-charcoal-muted leading-relaxed">
                {t.about.bio2}
              </p>

              <div className="rounded-2xl border border-gold/40 bg-ivory-warm/70 p-5 text-sm text-charcoal space-y-2">
                <p className="font-semibold text-maroon flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-burgundy" aria-hidden="true" />
                  <span>{t.about.editableBoxTitle}</span>
                </p>
                <p className="text-charcoal-muted leading-relaxed">
                  {t.about.editableBoxText}
                </p>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory border border-gold/40 hover:bg-burgundy transition-colors"
                >
                  <span>{t.about.contactCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-ivory-soft px-5 py-3 text-sm font-semibold text-maroon hover:bg-ivory-warm transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#1F7A4D]" aria-hidden="true" />
                  <span>{t.nav.whatsapp}</span>
                </a>
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-ivory-soft px-5 py-3 text-sm font-semibold text-maroon hover:bg-ivory-warm transition-colors"
                >
                  <Phone className="h-4 w-4 text-burgundy" aria-hidden="true" />
                  <span>
                    {t.cta.callPrefix} {siteConfig.contact.phone.display}
                  </span>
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
            eyebrow={t.about.philosophyEyebrow}
            title={t.about.philosophyTitle}
            subtitle={t.about.philosophySubtitle}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {t.about.principles.map((item, idx) => {
              const Icon = principleIcons[idx] ?? BookOpen;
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

      <CallToAction title={t.about.ctaTitle} description={t.about.ctaDesc} />
    </PageTransition>
  );
}
