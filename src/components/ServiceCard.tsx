import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { ServiceItem } from '../data/services';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{
        duration: 0.45,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-ivory-soft border border-gold/40 p-2 shadow-sm hover:shadow-xl hover:border-gold transition-all duration-300"
    >
      <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-gold/20 bg-ivory-soft">
        {/* Consistent 4:3 Image Frame */}
        <Link
          to={`/services/${service.slug}`}
          className="relative aspect-[4/3] w-full overflow-hidden bg-maroon-deep block"
          aria-label={`${t.servicesPage.learnMore}: ${service.title}`}
        >
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/60 via-transparent to-transparent"
            aria-hidden="true"
          />
          <span className="absolute top-3.5 left-3.5 rounded-full bg-maroon-deep/88 backdrop-blur-sm border border-gold/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-light">
            {service.categoryLabel}
          </span>
        </Link>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-serif text-2xl font-semibold text-maroon leading-snug group-hover:text-burgundy transition-colors">
            <Link to={`/services/${service.slug}`}>{service.title}</Link>
          </h3>

          <div className="mt-2.5 h-px w-10 bg-gold/60 group-hover:w-16 transition-all duration-300" aria-hidden="true" />

          <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
            {service.shortDescription}
          </p>

          {/* Actions */}
          <div className="mt-6 pt-4 border-t border-gold/25 flex items-center justify-between gap-3">
            <Link
              to={`/services/${service.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-maroon transition-colors"
            >
              <span>{t.servicesPage.learnMore}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              to={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-xs font-semibold text-ivory border border-gold/40 hover:bg-burgundy transition-colors"
            >
              <CalendarCheck className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
              <span>{t.servicesPage.bookNow}</span>
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
