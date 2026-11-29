import { motion, useReducedMotion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock, Info } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ContactForm } from '../components/ContactForm';
import {
  siteConfig,
  getPhoneHref,
  getIndiaPhoneHref,
  getWhatsAppHref,
  getEmailHref,
} from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { usePageSEO } from '../utils/seo';
import contactSanctuaryImg from '../assets/images/contact-sanctuary.jpg';

export function ContactPage() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const prefersReducedMotion = useReducedMotion();

  usePageSEO({
    title: `${t.nav.contact} | ${t.brand.name}`,
    description: t.contactPage.subtitle,
    path: '/contact',
  });

  return (
    <PageTransition>
      {/* Header Banner with Temple Sanctuary Background */}
      <section className="relative overflow-hidden bg-maroon-deep text-ivory py-16 sm:py-22 border-b border-gold/40">
        <div className="absolute inset-0">
          <img
            src={contactSanctuaryImg}
            alt="Serene Hindu temple corridor bathed in golden twilight with glowing brass diyas"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#2A0A15]/88 via-[#3B1020]/82 to-[#280914]/92"
            aria-hidden="true"
          />
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
            {t.contactPage.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            {t.contactPage.title}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-ivory/88 leading-relaxed">
            {t.contactPage.subtitle}
          </p>
        </motion.div>
      </section>

      {/* Main Content with Soft Sanctuary Background Image & Parchment Scrim */}
      <section className="relative py-14 sm:py-20 overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={contactSanctuaryImg}
            alt=""
            className="h-full w-full object-cover object-bottom opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/92 via-ivory/84 to-ivory/95 backdrop-blur-[1px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Info Column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="relative rounded-2xl bg-maroon-deep/96 text-ivory border border-gold/50 p-7 sm:p-8 shadow-xl space-y-6 overflow-hidden">
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.15, 0.35, 0.15] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-gold/25 blur-2xl"
                  aria-hidden="true"
                />

                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {t.brand.name}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-ivory">
                    {t.contactPage.cardTitle}
                  </h2>
                  <p className="mt-2 text-sm text-ivory/80 leading-relaxed">
                    {t.contactPage.cardDesc}
                  </p>
                </div>

                <div className="relative space-y-4 pt-1">
                  {/* Phone (UAE) */}
                  <a
                    href={getPhoneHref()}
                    className="flex items-start gap-3.5 rounded-xl border border-gold/30 bg-maroon/55 p-4 hover:border-gold transition-colors"
                  >
                    <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold-light font-semibold">
                        {t.contactPage.phoneUaeLabel}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-ivory">
                        {siteConfig.contact.phone.display}
                      </p>
                    </div>
                  </a>

                  {/* WhatsApp (UAE) */}
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-xl border border-gold/30 bg-[#1F7A4D]/90 p-4 hover:bg-[#19653F] transition-colors"
                  >
                    <MessageCircle
                      className="h-5 w-5 text-white shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/85 font-semibold">
                        {t.contactPage.whatsappUaeLabel}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-white">
                        {siteConfig.contact.phone.display} &rarr;
                      </p>
                    </div>
                  </a>

                  {/* India Alternate Number (+91) */}
                  <a
                    href={getIndiaPhoneHref()}
                    className="flex items-start gap-3.5 rounded-xl border border-gold/30 bg-maroon/55 p-4 hover:border-gold transition-colors"
                  >
                    <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold-light font-semibold">
                        {t.contactPage.indiaLabel}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-ivory">
                        {siteConfig.contact.indiaPhone.display}
                      </p>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href={getEmailHref()}
                    className="flex items-start gap-3.5 rounded-xl border border-gold/30 bg-maroon/55 p-4 hover:border-gold transition-colors"
                  >
                    <Mail className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-gold-light font-semibold">
                        {t.contactPage.emailLabel}
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-medium text-ivory break-all">
                        {siteConfig.contact.email.address}
                      </p>
                    </div>
                  </a>
                </div>

                {/* Location & Hours */}
                <div className="relative pt-4 border-t border-gold/25 space-y-3.5 text-sm text-ivory/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-gold-light">{t.brand.serviceArea}</p>
                      <p className="mt-1 text-xs sm:text-sm text-ivory/75 leading-relaxed">
                        {t.brand.addressNote}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>{t.brand.hours}</span>
                  </div>
                </div>
              </div>

              {/* Consultation Note */}
              <div className="rounded-2xl border border-gold/40 bg-ivory-soft/95 backdrop-blur-sm p-5 text-xs sm:text-sm text-charcoal-muted flex items-start gap-3 shadow-sm">
                <Info className="h-5 w-5 text-burgundy shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>{t.contactPage.appointmentsTitle}</strong>{' '}
                  {t.contactPage.appointmentsNoteStart}{' '}
                  <span className="font-semibold text-maroon">
                    {siteConfig.contact.phone.display}
                  </span>
                  . {t.contactPage.appointmentsNoteMid}{' '}
                  <span className="font-semibold text-maroon">
                    {siteConfig.contact.indiaPhone.display}
                  </span>
                  .
                </p>
              </div>
            </motion.div>

            {/* Contact Form Column */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
