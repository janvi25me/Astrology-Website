import { Phone, MessageCircle, Mail, MapPin, Clock, Info } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ContactForm } from '../components/ContactForm';
import {
  siteConfig,
  getPhoneHref,
  getIndiaPhoneHref,
  getWhatsAppHref,
  getEmailHref,
} from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { usePageSEO } from '../utils/seo';

export function ContactPage() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  usePageSEO({
    title: `${t.nav.contact} | ${t.brand.name}`,
    description: t.contactPage.subtitle,
    path: '/contact',
  });

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="bg-maroon-radial text-ivory py-16 sm:py-20 border-b border-gold/35 relative overflow-hidden">
        <div className="bg-mandala-pattern absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
            {t.contactPage.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            {t.contactPage.title}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-ivory/85 leading-relaxed">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-maroon-deep text-ivory border border-gold/45 p-7 sm:p-8 shadow-lg space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {t.brand.name}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-ivory">
                    {t.contactPage.cardTitle}
                  </h2>
                  <p className="mt-2 text-sm text-ivory/80 leading-relaxed">
                    {t.contactPage.cardDesc}
                  </p>
                </div>

                <div className="space-y-4 pt-1">
                  {/* Phone (UAE) */}
                  <a
                    href={getPhoneHref()}
                    className="flex items-start gap-3.5 rounded-xl border border-gold/30 bg-maroon/50 p-4 hover:border-gold transition-colors"
                  >
                    <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold-light font-semibold">
                        {t.contactPage.phoneUaeLabel}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-ivory">
                        {siteConfig.contact.phone.display}
                      </p>
                    </div>
                  </a>

                  {/* WhatsApp (UAE) */}
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-xl border border-gold/30 bg-[#1F7A4D]/85 p-4 hover:bg-[#19653F] transition-colors"
                  >
                    <MessageCircle
                      className="h-5 w-5 text-white shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/85 font-semibold">
                        {t.contactPage.whatsappUaeLabel}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-white">
                        {siteConfig.contact.phone.display} &rarr;
                      </p>
                    </div>
                  </a>

                  {/* India Alternate Number (+91) */}
                  <a
                    href={getIndiaPhoneHref()}
                    className="flex items-start gap-3.5 rounded-xl border border-gold/30 bg-maroon/50 p-4 hover:border-gold transition-colors"
                  >
                    <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold-light font-semibold">
                        {t.contactPage.indiaLabel}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-ivory">
                        {siteConfig.contact.indiaPhone.display}
                      </p>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href={getEmailHref()}
                    className="flex items-start gap-3.5 rounded-xl border border-gold/30 bg-maroon/50 p-4 hover:border-gold transition-colors"
                  >
                    <Mail className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-gold-light font-semibold">
                        {t.contactPage.emailLabel}
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-medium text-ivory break-all">
                        {siteConfig.contact.email.address}
                      </p>
                    </div>
                  </a>
                </div>

                {/* Location & Hours */}
                <div className="pt-4 border-t border-gold/25 space-y-3.5 text-sm text-ivory/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-gold-light">{t.brand.serviceArea}</p>
                      <p className="mt-1 text-xs sm:text-sm text-ivory/75 leading-relaxed">
                        {t.brand.addressNote}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>{t.brand.hours}</span>
                  </div>
                </div>
              </div>

              {/* Consultation Note */}
              <div className="rounded-2xl border border-gold/35 bg-ivory-warm/70 p-5 text-xs sm:text-sm text-charcoal-muted flex items-start gap-3">
                <Info className="h-5 w-5 text-burgundy shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>{t.contactPage.appointmentsTitle}</strong>{' '}
                  {t.contactPage.appointmentsNoteStart}{' '}
                  <span className="font-semibold text-maroon">
                    {siteConfig.contact.phone.display}
                  </span>
                  . {t.contactPage.appointmentsNoteMid}{' '}
                  <span className="font-semibold text-maroon">
                    {siteConfig.contact.indiaPhone.display}
                  </span>
                  .
                </p>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
