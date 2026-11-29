import { useState } from 'react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { CallToAction } from '../components/CallToAction';
import { getLocalizedServices, ServiceCategory } from '../data/services';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { usePageSEO } from '../utils/seo';

type FilterOption = 'All' | ServiceCategory;

export function ServicesPage() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const localizedServices = getLocalizedServices(lang);

  usePageSEO({
    title: `${t.nav.services} | ${t.brand.name}`,
    description: t.servicesPage.subtitle,
    path: '/services',
  });

  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredServices =
    activeFilter === 'All'
      ? localizedServices
      : localizedServices.filter((s) => s.category === activeFilter);

  const filterTabs: { label: string; value: FilterOption; count: number }[] = [
    { label: t.servicesPage.allLabel, value: 'All', count: localizedServices.length },
    {
      label: t.servicesPage.astrologyLabel,
      value: 'Astrology & Guidance',
      count: localizedServices.filter((s) => s.category === 'Astrology & Guidance').length,
    },
    {
      label: t.servicesPage.poojaLabel,
      value: 'Pooja & Ceremonies',
      count: localizedServices.filter((s) => s.category === 'Pooja & Ceremonies').length,
    },
  ];

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="bg-maroon-radial text-ivory py-16 sm:py-20 border-b border-gold/35 relative overflow-hidden">
        <div className="bg-mandala-pattern absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
            {t.servicesPage.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            {t.servicesPage.title}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-ivory/85 leading-relaxed">
            {t.servicesPage.subtitle}
          </p>
        </div>
      </section>

      {/* Filter & Service Grid */}
      <section className="py-14 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10">
            <SectionHeading
              title={t.servicesPage.browseTitle}
              align="left"
              className="mb-0"
            />

            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex flex-wrap gap-2 rounded-2xl bg-ivory-warm p-1.5 border border-gold/35 self-start"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.value)}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-maroon text-ivory shadow-sm'
                        : 'text-charcoal hover:text-maroon'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <CallToAction title={t.servicesPage.ctaTitle} description={t.servicesPage.ctaDesc} />
    </PageTransition>
  );
}
