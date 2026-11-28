import { ExternalLink, Info, Star } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { SectionHeading } from '../components/SectionHeading';
import { TestimonialCard } from '../components/TestimonialCard';
import { CallToAction } from '../components/CallToAction';
import { testimonialsData } from '../data/testimonials';
import { siteConfig } from '../config/siteConfig';
import { usePageSEO } from '../utils/seo';

export function TestimonialsPage() {
  usePageSEO({
    title: `Testimonials | ${siteConfig.brand.name}`,
    description: `Client testimonials section and Google Reviews integration for ${siteConfig.brand.name} by ${siteConfig.brand.practitionerName} in Dubai, UAE.`,
    path: '/testimonials',
  });

  const { googleReviewsUrl, hasGoogleReviewsUrl } = siteConfig.reviews;

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="bg-maroon-radial text-ivory py-16 sm:py-20 border-b border-gold/35 relative overflow-hidden">
        <div className="bg-mandala-pattern absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
            Words from Families &amp; Clients
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            Client Testimonials
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-ivory/85 leading-relaxed">
            Reflections and experiences from individuals and families guided by{' '}
            {siteConfig.brand.practitionerName} across Dubai and the UAE.
          </p>
        </div>
      </section>

      {/* Authentic Placeholder Transparency Notice & Google Reviews Option */}
      <section className="py-14 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-gold/45 bg-ivory-warm/80 p-6 sm:p-7 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <Info className="h-6 w-6 text-burgundy shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-maroon">
                  Verified Client Reviews Only
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-charcoal-muted leading-relaxed">
                  To uphold complete honesty and trust, {siteConfig.brand.name} does not
                  publish fabricated reviews or invented client names. The cards below are
                  clearly marked sample placeholders ready to be replaced with verified
                  client feedback and a live Google Reviews link.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              {hasGoogleReviewsUrl && googleReviewsUrl ? (
                <a
                  href={googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory border border-gold/45 hover:bg-burgundy transition-colors"
                >
                  <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                  <span>View Google Reviews</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-ivory-soft px-5 py-3 text-xs sm:text-sm font-medium text-maroon">
                  <Star className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  <span>Google Reviews Link: Ready in siteConfig.ts</span>
                </div>
              )}
            </div>
          </div>

          <SectionHeading
            eyebrow="Sample Layout"
            title="Client Feedback Cards"
            subtitle="Each card includes a 5-star visual rating element and space for the client's name, service received, and Emirate."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
            {testimonialsData.map((item, idx) => (
              <TestimonialCard key={item.id} testimonial={item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title="Would You Like to Enquire About a Consultation or Pooja?"
        description="Reach out to Rashmin Pandit for Vedic astrology readings, Kundali matching, or Hindu ceremonies tailored to your family in Dubai and the UAE."
      />
    </PageTransition>
  );
}
