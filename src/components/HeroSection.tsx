import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, MapPin } from 'lucide-react';
import heroTempleImg from '../assets/images/hero-temple.jpg';
import { siteConfig } from '../config/siteConfig';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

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
          className="absolute inset-0 bg-gradient-to-r from-[#2A0A15]/95 via-[#3B1020]/84 to-[#2A0A15]/68"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#240812]/90 via-transparent to-[#240812]/35"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Mandala Watermark */}
      <div
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 opacity-10 hidden lg:block"
        aria-hidden="true"
      >
        <svg width="520" height="520" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="90" stroke="#D5AD66" strokeWidth="0.6" />
          <circle
            cx="100"
            cy="100"
            r="72"
            stroke="#D5AD66"
            strokeWidth="0.6"
            strokeDasharray="3 3"
          />
          <circle cx="100" cy="100" r="52" stroke="#D5AD66" strokeWidth="0.6" />
          <path
            d="M100 10L112 88L190 100L112 112L100 190L88 112L10 100L88 88L100 10Z"
            stroke="#D5AD66"
            strokeWidth="0.6"
          />
          <path
            d="M36 36L96 90L164 36L110 96L164 164L104 110L36 164L90 104L36 36Z"
            stroke="#D5AD66"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="max-w-3xl">
          <motion.div
            {...fadeUp(0.05)}
            className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-maroon-deep/70 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{siteConfig.brand.name} &bull; {siteConfig.brand.practitionerName}</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.14)}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-ivory leading-[1.12]"
          >
            {siteConfig.brand.tagline}
          </motion.h1>

          <motion.p
            {...fadeUp(0.24)}
            className="mt-6 text-base sm:text-lg text-ivory/88 leading-relaxed max-w-2xl"
          >
            Welcome to <strong className="font-semibold text-gold-light">{siteConfig.brand.name}</strong>.
            Guided by <strong className="font-semibold text-gold-light">{siteConfig.brand.practitionerName}</strong>,
            we bring authentic Vedic Astrology consultations, Kundali Milan, and traditional Hindu
            Pooja &amp; religious ceremonies to families and businesses across Dubai and the UAE.
          </motion.p>

          <motion.div
            {...fadeUp(0.34)}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm sm:text-base font-semibold text-maroon-deep shadow-lg shadow-black/25 hover:bg-gold-light transition-all duration-200 active:scale-[0.98]"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-maroon/50 backdrop-blur-sm px-7 py-3.5 text-sm sm:text-base font-semibold text-ivory hover:bg-maroon hover:border-gold transition-all duration-200"
            >
              <span>Explore Our Services</span>
            </Link>
          </motion.div>

          <motion.div
            {...fadeUp(0.44)}
            className="mt-10 pt-7 border-t border-gold/25 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-ivory/80"
          >
            <div className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
              <span>Serving {siteConfig.contact.location.serviceArea}</span>
            </div>
            <div className="text-gold-light/90">
              Vedic Jyotish &bull; Kundali Milan &bull; Sacred Hindu Rituals
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
