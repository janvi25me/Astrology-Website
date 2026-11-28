import { useState } from 'react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { CallToAction } from '../components/CallToAction';
import { servicesData, ServiceCategory } from '../data/services';
import { siteConfig } from '../config/siteConfig';
import { usePageSEO } from '../utils/seo';

type FilterOption = 'All' | ServiceCategory;

export function ServicesPage() {
  usePageSEO({
    title: `Services | ${siteConfig.brand.name} — Vedic Astrology & Pooja in Dubai`,
    description:
      'Explore all 9 sacred services by JAHNAVI Astrology & Rashmin Pandit in Dubai: Vedic Astrology, Kundali Milan, Business Guidance, Satyanarayan Katha, Wedding Ceremonies, Ganesh Puja, Nav Chandi Yagya, Gruh Pravesh, and Vastu Puja.',
    path: '/services',
  });

  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredServices =
    activeFilter === 'All'
      ? servicesData
      : servicesData.filter((s) => s.category === activeFilter);

  const filterTabs: { label: string; value: FilterOption; count: number }[] = [
    { label: 'All Services', value: 'All', count: servicesData.length },
    {
      label: 'Astrology & Guidance',
      value: 'Astrology & Guidance',
      count: servicesData.filter((s) => s.category === 'Astrology & Guidance').length,
    },
    {
      label: 'Pooja & Ceremonies',
      value: 'Pooja & Ceremonies',
      count: servicesData.filter((s) => s.category === 'Pooja & Ceremonies').length,
    },
  ];

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="bg-maroon-radial text-ivory py-16 sm:py-20 border-b border-gold/35 relative overflow-hidden">
        <div className="bg-mandala-pattern absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
            Our Sacred Offerings
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            Vedic Astrology &amp; Hindu Pooja Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-ivory/85 leading-relaxed">
            Comprehensive spiritual consultations and ceremonial services conducted by{' '}
            {siteConfig.brand.practitionerName} across Dubai and the United Arab Emirates.
          </p>
        </div>
      </section>

      {/* Filter & Service Grid */}
      <section className="py-14 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10">
            <SectionHeading
              title="Browse Our Services"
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

      <CallToAction
        title="Need Help Selecting the Right Puja or Muhurat?"
        description="Speak directly with Rashmin Pandit to discuss your family’s ceremony requirements, auspicious dates, or personal Vedic astrology consultation."
      />
    </PageTransition>
  );
}
