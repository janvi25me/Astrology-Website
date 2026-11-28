import { motion, useReducedMotion } from 'framer-motion';
import { OrnamentalDivider } from './OrnamentalDivider';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCenter = align === 'center';
  const titleColor = theme === 'dark' ? 'text-ivory' : 'text-maroon';
  const subtitleColor = theme === 'dark' ? 'text-ivory/80' : 'text-charcoal-muted';
  const eyebrowColor = theme === 'dark' ? 'text-gold-light' : 'text-burgundy';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? 'mx-auto text-center max-w-2xl' : 'text-left max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.24em] mb-2.5 ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-tight ${titleColor}`}
      >
        {title}
      </h2>
      {isCenter ? (
        <OrnamentalDivider theme={theme} className="my-4" />
      ) : (
        <div
          className={`mt-3.5 mb-4 h-0.5 w-16 ${
            theme === 'dark' ? 'bg-gold/70' : 'bg-gold'
          }`}
          aria-hidden="true"
        />
      )}
      {subtitle && (
        <p className={`text-base sm:text-[1.05rem] leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
