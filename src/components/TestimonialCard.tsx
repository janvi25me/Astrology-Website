import { motion, useReducedMotion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TestimonialItem } from '../data/testimonials';

interface TestimonialCardProps {
  testimonial: TestimonialItem;
  index?: number;
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.08, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col justify-between rounded-2xl bg-ivory-soft border border-gold/35 p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          {/* Star Rating Visual */}
          <div
            className="flex items-center gap-1"
            aria-label={`${testimonial.rating} out of 5 stars visual placeholder`}
          >
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className={`h-4 w-4 ${
                  starIdx < testimonial.rating
                    ? 'fill-gold text-gold'
                    : 'text-gold/30'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>

          {testimonial.isPlaceholder && (
            <span className="rounded-full bg-ivory-warm border border-gold/40 px-2.5 py-0.5 text-[11px] font-semibold text-burgundy">
              {testimonial.label}
            </span>
          )}
        </div>

        <Quote className="h-6 w-6 text-gold/60 mb-2.5" aria-hidden="true" />

        <p className="text-sm sm:text-[0.95rem] text-charcoal leading-relaxed italic">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-gold/20">
        <p className="font-serif text-lg font-semibold text-maroon">
          {testimonial.clientDisplay}
        </p>
        <p className="text-xs text-charcoal-muted mt-0.5">
          {testimonial.serviceName} &bull; {testimonial.location}
        </p>
      </div>
    </motion.article>
  );
}
