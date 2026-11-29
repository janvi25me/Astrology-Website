import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import {
  siteConfig,
  getPhoneHref,
  getWhatsAppHref,
  getEmailHref,
} from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const navItems = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.services, path: '/services' },
    { label: t.nav.testimonials, path: '/testimonials' },
    { label: t.nav.contact, path: '/contact' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement / Contact Strip */}
      <div className="bg-maroon-deep text-ivory/90 border-b border-gold/25 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-gold-light/95">
            <MapPin className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
            <span className="truncate">{t.brand.serviceArea}</span>
          </div>
          <div className="flex items-center gap-4 sm:gap-5">
            <a
              href={getPhoneHref()}
              className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{siteConfig.contact.phone.display}</span>
            </a>
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>
                {t.nav.whatsapp}: {siteConfig.contact.phone.display}
              </span>
            </a>
            <a
              href={getEmailHref()}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{siteConfig.contact.email.address}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-ivory-soft/95 backdrop-blur-md shadow-md border-gold/30'
            : 'bg-ivory-soft/90 backdrop-blur-sm border-gold/20'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-18 sm:h-20 items-center justify-between gap-3">
            {/* Brand Logo */}
            <Link
              to="/"
              className="group flex items-center gap-2.5 sm:gap-3 shrink-0"
              aria-label={`${t.brand.name} ${t.nav.home}`}
            >
              <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-maroon border border-gold/60 shadow-sm group-hover:border-gold transition-colors">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="18" r="14" stroke="#D5AD66" strokeWidth="1.2" />
                  <circle
                    cx="18"
                    cy="18"
                    r="9.5"
                    stroke="#D5AD66"
                    strokeWidth="0.9"
                    strokeDasharray="2.5 2.5"
                  />
                  <path
                    d="M18 5.5L20.3 15.7L30.5 18L20.3 20.3L18 30.5L15.7 20.3L5.5 18L15.7 15.7L18 5.5Z"
                    fill="#D5AD66"
                  />
                  <circle cx="18" cy="18" r="2.2" fill="#4A1728" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-['Cinzel',Georgia,serif] text-base sm:text-xl font-bold tracking-[0.12em] text-maroon leading-none">
                  {t.brand.shortTitle}
                </span>
                <span className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy leading-none">
                  {t.brand.subTitle}
                </span>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-7">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative py-2 text-sm font-medium tracking-wide transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-maroon font-semibold'
                        : 'text-charcoal hover:text-burgundy'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId={prefersReducedMotion ? undefined : 'nav-active-underline'}
                          className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gold-dark"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Language Switcher + Book Now CTA + Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              <LanguageSwitcher variant="header" />

              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center justify-center rounded-full bg-maroon px-4 lg:px-5 py-2.5 text-xs lg:text-sm font-semibold text-ivory shadow-sm border border-gold/40 hover:bg-burgundy hover:border-gold transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
              >
                {t.nav.bookNow}
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold/40 bg-ivory text-maroon hover:bg-ivory-warm transition-colors"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-gold/25 bg-ivory-soft shadow-xl"
            >
              <div className="px-5 py-6 space-y-2.5">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-maroon text-ivory font-semibold'
                          : 'text-charcoal hover:bg-ivory-warm hover:text-maroon'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}

                <div className="pt-2">
                  <LanguageSwitcher variant="drawer" />
                </div>

                <div className="pt-3 mt-2 border-t border-gold/25 space-y-3">
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center rounded-full bg-maroon px-5 py-3.5 text-base font-semibold text-ivory border border-gold/40 shadow-sm hover:bg-burgundy transition-colors"
                  >
                    {t.nav.bookConsultation}
                  </Link>
                  <div className="flex items-center justify-between text-xs text-charcoal-muted px-1 pt-1">
                    <span>{t.brand.practitionerName}</span>
                    <span>Dubai, UAE</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
