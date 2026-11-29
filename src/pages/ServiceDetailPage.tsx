import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  CalendarCheck,
  MessageCircle,
  Phone,
  Sparkles,
  Info,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ServiceCard } from '../components/ServiceCard';
import { CallToAction } from '../components/CallToAction';
import { getServiceBySlug, getLocalizedServices } from '../data/services';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { usePageSEO } from '../utils/seo';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const service = slug ? getServiceBySlug(slug, lang) : undefined;
  const localizedServices = getLocalizedServices(lang);

  usePageSEO({
    title: service
      ? `${service.title} | ${t.brand.name}`
      : `${t.serviceDetail.notFoundTitle} | ${t.brand.name}`,
    description: service ? service.shortDescription : t.servicesPage.subtitle,
    path: service ? `/services/${service.slug}` : '/services',
  });

  if (!service) {
    return (
      <PageTransition>
        <section className="py-24 bg-ivory text-center px-4">
          <h1 className="font-serif text-4xl font-semibold text-maroon">
            {t.serviceDetail.notFoundTitle}
          </h1>
          <p className="mt-3 text-charcoal-muted">{t.serviceDetail.notFoundDesc}</p>
          <Link
            to="/services"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory hover:bg-burgundy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.serviceDetail.backToAll}</span>
          </Link>
        </section>
      </PageTransition>
    );
  }

  const relatedServices = localizedServices
    .filter((item) => item.id !== service.id && item.category === service.category)
    .slice(0, 3);

  return (
    <PageTransition>
      {/* Breadcrumb & Hero */}
      <section className="bg-maroon-radial text-ivory py-12 sm:py-16 border-b border-gold/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-gold-light hover:text-ivory transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.serviceDetail.backToAll}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block rounded-full border border-gold/45 bg-maroon-deep/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                {service.categoryLabel}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-ivory leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
                {service.fullDescription}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-maroon-deep hover:bg-gold-light transition-colors"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.serviceDetail.bookThisService}</span>
                </Link>
                <a
                  href={getWhatsAppHref(
                    `Namaste ${siteConfig.brand.practitionerName} ji, I would like to enquire about ${service.title}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1F7A4D] border border-gold/40 px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#19653F] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.serviceDetail.enquireWhatsapp}</span>
                </a>
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-maroon-deep/45 px-5 py-3.5 text-sm font-semibold text-ivory hover:bg-maroon transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>
                    {t.serviceDetail.callPrefix} {siteConfig.contact.phone.display}
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-gold/45 shadow-2xl">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="py-14 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Highlights */}
            <div className="lg:col-span-2 rounded-2xl bg-ivory-soft border border-gold/35 p-7 sm:p-8 shadow-sm">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-maroon mb-5 flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-burgundy" aria-hidden="true" />
                <span>{t.serviceDetail.whatIncluded}</span>
              </h2>
              <ul className="space-y-3.5">
                {service.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-charcoal">
                    <CheckCircle2
                      className="h-5 w-5 text-burgundy shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-gold/25">
                <h3 className="font-serif text-xl font-semibold text-maroon mb-3">
                  {t.serviceDetail.idealFor}
                </h3>
                <ul className="space-y-2 text-sm sm:text-base text-charcoal-muted">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-dark shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Preparation & Booking Sidebar */}
            <aside className="space-y-6">
              <div className="rounded-2xl bg-ivory-warm/75 border border-gold/40 p-6 shadow-sm">
                <h3 className="font-serif text-xl font-semibold text-maroon flex items-center gap-2 mb-3">
                  <Info className="h-5 w-5 text-burgundy" aria-hidden="true" />
                  <span>{t.serviceDetail.prepGuidance}</span>
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {service.preparationNote}
                </p>
              </div>

              <div className="rounded-2xl bg-maroon-deep text-ivory border border-gold/45 p-6 shadow-md space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-gold-light">
                  {t.serviceDetail.scheduleWith}
                </h3>
                <p className="text-sm text-ivory/80 leading-relaxed">
                  {t.serviceDetail.scheduleDesc}
                </p>
                <div className="space-y-2.5 pt-1">
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="flex w-full items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-maroon-deep hover:bg-gold-light transition-colors"
                  >
                    {t.serviceDetail.openForm}
                  </Link>
                  <a
                    href={getPhoneHref()}
                    className="flex w-full items-center justify-center rounded-full border border-gold/45 px-5 py-3 text-sm font-semibold text-ivory hover:bg-maroon transition-colors"
                  >
                    {t.serviceDetail.callPrefix} {siteConfig.contact.phone.display}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-14 sm:py-16 bg-ivory-warm/45 border-t border-gold/25">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-semibold text-maroon mb-8">
              {t.serviceDetail.relatedTitlePrefix} {service.categoryLabel}{' '}
              {t.serviceDetail.relatedTitleSuffix}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {relatedServices.map((rel, idx) => (
                <ServiceCard key={rel.id} service={rel} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CallToAction />
    </PageTransition>
  );
}
