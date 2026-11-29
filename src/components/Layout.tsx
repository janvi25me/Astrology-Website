import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingContactButtons } from './FloatingContactButtons';
import { MobileContactBar } from './MobileContactBar';
import { ScrollToTop } from './ScrollToTop';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';

export function Layout() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-maroon focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
      >
        {t.nav.skipToContent}
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <FloatingContactButtons />
      <MobileContactBar />
    </div>
  );
}
