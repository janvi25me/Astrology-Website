import { Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  variant?: 'header' | 'drawer';
}

export function LanguageSwitcher({ variant = 'header' }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  if (variant === 'drawer') {
    return (
      <div className="flex items-center justify-between rounded-xl border border-gold/35 bg-ivory px-4 py-3">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-maroon">
          <Languages className="h-4 w-4 text-burgundy" aria-hidden="true" />
          <span>{lang === 'hi' ? 'भाषा चुनें' : 'Language'}</span>
        </span>
        <div
          role="group"
          aria-label="Select website language"
          className="inline-flex rounded-full bg-ivory-warm p-1 border border-gold/40"
        >
          <button
            type="button"
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              lang === 'en'
                ? 'bg-maroon text-ivory shadow-sm'
                : 'text-charcoal hover:text-maroon'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            aria-pressed={lang === 'hi'}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              lang === 'hi'
                ? 'bg-maroon text-ivory shadow-sm'
                : 'text-charcoal hover:text-maroon'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Switch language between English and Hindi"
      className="inline-flex items-center rounded-full border border-gold/45 bg-ivory p-0.5 shadow-xs"
    >
      <span className="hidden xl:inline-flex items-center pl-2.5 pr-1 text-burgundy">
        <Languages className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
          lang === 'en'
            ? 'bg-maroon text-ivory shadow-xs'
            : 'text-charcoal hover:text-maroon'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('hi')}
        aria-pressed={lang === 'hi'}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
          lang === 'hi'
            ? 'bg-maroon text-ivory shadow-xs'
            : 'text-charcoal hover:text-maroon'
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
