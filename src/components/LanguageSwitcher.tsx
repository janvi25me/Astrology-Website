import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  variant?: 'header' | 'drawer';
}

export function LanguageSwitcher({ variant = 'header' }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  if (variant === 'drawer') {
    return (
      <div className="flex items-center justify-between rounded-xl border border-gold/35 bg-ivory px-4 py-3">
        <span className="text-sm font-medium text-maroon">
          {lang === 'hi' ? 'भाषा चुनें' : 'Language'}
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
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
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
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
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
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 sm:px-3 py-1 text-xs font-semibold transition-colors ${
          lang === 'en'
            ? 'bg-maroon text-ivory shadow-xs'
            : 'text-charcoal hover:text-maroon'
        }`}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => setLang('hi')}
        aria-pressed={lang === 'hi'}
        className={`rounded-full px-2.5 sm:px-3 py-1 text-xs font-semibold transition-colors ${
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
