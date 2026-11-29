import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { usePageSEO } from '../utils/seo';

export function NotFoundPage() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  usePageSEO({
    title: `404 | ${t.brand.name}`,
    description: t.notFound.desc,
    path: '/404',
  });

  return (
    <PageTransition>
      <section className="py-24 sm:py-32 bg-ivory px-4 text-center">
        <div className="mx-auto max-w-xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-burgundy">
            {t.notFound.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-maroon">
            {t.notFound.title}
          </h1>
          <p className="text-base text-charcoal-muted leading-relaxed">{t.notFound.desc}</p>
          <div className="pt-3 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory hover:bg-burgundy transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t.notFound.returnHome}</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center rounded-full border border-maroon px-6 py-3 text-sm font-semibold text-maroon hover:bg-ivory-warm transition-colors"
            >
              {t.notFound.viewServices}
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
