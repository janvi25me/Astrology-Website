import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CalendarCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig, getPhoneHref, getWhatsAppHref } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';

interface CallToActionProps {
  title?: string;
  description?: string;
}

export function CallToAction({ title, description }: CallToActionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const heading = title ?? t.cta.defaultTitle;
  const desc = description ?? t.cta.defaultDesc;

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl bg-maroon-radial border border-gold/45 px-6 py-12 sm:px-12 sm:py-16 text-center text-ivory shadow-xl"
        >
          <div className="bg-mandala-pattern absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
              {t.cta.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold text-ivory leading-tight">
              {heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-ivory/85 leading-relaxed">
              {desc}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm sm:text-base font-semibold text-maroon-deep shadow-md hover:bg-gold-light transition-colors"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.cta.bookBtn}</span>
              </Link>

              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1F7A4D] border border-gold/40 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#19653F] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.cta.whatsappBtn}</span>
              </a>

              <a
                href={getPhoneHref()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-gold/55 bg-maroon-deep/50 px-6 py-3.5 text-sm sm:text-base font-semibold text-ivory hover:bg-maroon transition-colors"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>
                  {t.cta.callPrefix} {siteConfig.contact.phone.display}
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
