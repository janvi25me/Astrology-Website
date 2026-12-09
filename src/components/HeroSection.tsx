import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, MapPin } from 'lucide-react';
import heroTempleImg from '../assets/images/hero-temple.jpg';
import { getLocalizedServices } from '../data/services';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';

const showcaseIds = [
  'vedic-astrology',
  'ganesh-puja',
  'gruh-pravesh',
  'office-pooja',
  'car-pooja',
  'durga-pooja',
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const localizedServices = getLocalizedServices(lang);

  const showcaseItems = showcaseIds
    .map((id) => localizedServices.find((s) => s.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || showcaseItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % showcaseItems.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, showcaseItems.length]);

  const currentItem = showcaseItems[activeSlide] ?? showcaseItems[0];

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden bg-maroon-deep text-ivory">
      {/* Background Photograph */}
      <div className="absolute inset-0">
        <img
          src={heroTempleImg}
          alt="Traditional Hindu temple courtyard illuminated by golden brass oil diyas and sacred kalash at twilight"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#260913]/96 via-[#39101F]/88 to-[#240812]/78"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#240812]/95 via-transparent to-[#240812]/40"
          aria-hidden="true"
        />
      </div>

      {/* Slowly Rotating Sacred Mandala Watermark */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 110, repeat: Infinity, ease: 'linear' }
        }
        className="pointer-events-none absolute -right-28 top-1/2 -translate-y-1/2 opacity-15 hidden lg:block"
        aria-hidden="true"
      >
        <svg width="580" height="580" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="94" stroke="#D5AD66" strokeWidth="0.55" />
          <circle
            cx="100"
            cy="100"
            r="76"
            stroke="#D5AD66"
            strokeWidth="0.55"
            strokeDasharray="2.5 3"
          />
          <circle cx="100" cy="100" r="56" stroke="#D5AD66" strokeWidth="0.55" />
          <path
            d="M100 6L112 88L194 100L112 112L100 194L88 112L6 100L88 88L100 6Z"
            stroke="#D5AD66"
            strokeWidth="0.55"
          />
          <path
            d="M34 34L96 90L166 34L110 96L166 166L104 110L34 166L90 104L34 34Z"
            stroke="#D5AD66"
            strokeWidth="0.5"
          />
        </svg>
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-26">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-maroon-deep/75 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.14)}
              className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-ivory leading-[1.14]"
            >
              {t.hero.heading}
            </motion.h1>

            <motion.p
              {...fadeUp(0.24)}
              className="mt-6 text-base sm:text-lg text-ivory/88 leading-relaxed max-w-2xl"
            >
              {t.hero.descriptionPrefix}{' '}
              <strong className="font-semibold text-gold-light">{t.brand.name}</strong>{' '}
              {t.hero.descriptionMiddle}{' '}
              <strong className="font-semibold text-gold-light">
                {t.brand.practitionerName}
              </strong>
              {t.hero.descriptionSuffix}
            </motion.p>

            <motion.div
              {...fadeUp(0.34)}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm sm:text-base font-semibold text-maroon-deep shadow-lg shadow-black/25 hover:bg-gold-light transition-all duration-200 active:scale-[0.98]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-maroon/50 backdrop-blur-sm px-7 py-3.5 text-sm sm:text-base font-semibold text-ivory hover:bg-maroon hover:border-gold transition-all duration-200"
              >
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </motion.div>

            <motion.div
              {...fadeUp(0.44)}
              className="mt-10 pt-7 border-t border-gold/25 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-ivory/80"
            >
              <div className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <span>
                  {t.hero.servingPrefix} {t.brand.serviceArea}
                </span>
              </div>
              <div className="text-gold-light/90">{t.hero.disciplines}</div>
            </motion.div>
          </div>

          {/* Right Column: Classic Temple-Arch (Jharokha) Featured Ritual Frame */}
          {currentItem && (
            <motion.div
              {...fadeUp(0.28)}
              className="lg:col-span-5 hidden lg:flex justify-end"
            >
              <div className="w-full max-w-sm rounded-t-[170px] rounded-b-3xl border border-gold/55 bg-maroon-deep/70 backdrop-blur-md p-3.5 shadow-2xl">
                <div className="rounded-t-[156px] rounded-b-2xl border border-gold/30 overflow-hidden bg-maroon-deep">
                  <Link
                    to={`/services/${currentItem.slug}`}
                    className="block relative aspect-[4/4.2] overflow-hidden"
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentItem.id}
                        src={currentItem.image}
                        alt={currentItem.imageAlt}
                        initial={prefersReducedMotion ? false : { opacity: 0.25, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0.2 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-maroon-deep via-maroon-deep/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 inset-x-5 text-center">
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light mb-1">
                        {currentItem.categoryLabel}
                      </span>
                      <p className="font-serif text-2xl font-semibold text-ivory leading-tight">
                        {currentItem.title}
                      </p>
                    </div>
                  </Link>

                  <div className="px-5 py-3.5 flex items-center justify-between border-t border-gold/25 bg-maroon-deep/90">
                    <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured services preview">
                      {showcaseItems.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={item.title}
                          aria-selected={idx === activeSlide}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            idx === activeSlide
                              ? 'w-6 bg-gold'
                              : 'w-2 bg-gold/35 hover:bg-gold/65'
                          }`}
                        />
                      ))}
                    </div>
                    <Link
                      to={`/services/${currentItem.slug}`}
                      className="text-xs font-semibold text-gold-light hover:text-ivory inline-flex items-center gap-1 transition-colors"
                    >
                      <span>{t.servicesPage.learnMore}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
