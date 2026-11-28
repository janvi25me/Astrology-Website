import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { usePageSEO } from '../utils/seo';
import { siteConfig } from '../config/siteConfig';

export function NotFoundPage() {
  usePageSEO({
    title: `Page Not Found | ${siteConfig.brand.name}`,
    description: 'The page you are looking for could not be found.',
    path: '/404',
  });

  return (
    <PageTransition>
      <section className="py-24 sm:py-32 bg-ivory px-4 text-center">
        <div className="mx-auto max-w-xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-burgundy">
            404 &bull; Page Not Found
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-maroon">
            Let Us Guide You Back
          </h1>
          <p className="text-base text-charcoal-muted leading-relaxed">
            The page you requested does not exist or may have moved. Explore our home
            page or browse our Vedic astrology and pooja services.
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory hover:bg-burgundy transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center rounded-full border border-maroon px-6 py-3 text-sm font-semibold text-maroon hover:bg-ivory-warm transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
