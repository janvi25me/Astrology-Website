import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import {
  siteConfig,
  getPhoneHref,
  getIndiaPhoneHref,
  getWhatsAppHref,
  getEmailHref,
} from '../config/siteConfig';
import { getLocalizedServices } from '../data/services';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../i18n/translations';
import footerSanctuaryImg from '../assets/images/contact-sanctuary.jpg';

export function Footer() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const localizedServices = getLocalizedServices(lang);
  const configuredSocials = siteConfig.socialLinks.filter((s) => s.isConfigured && s.url);

  const navItems = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.services, path: '/services' },
    { label: t.nav.testimonials, path: '/testimonials' },
    { label: t.nav.contact, path: '/contact' },
  ];

  return (
    <footer className="relative overflow-hidden bg-maroon-deep text-ivory/85 border-t border-gold/30 pb-24 md:pb-10">
      {/* Subtle Transparent Temple Background Image for Desktop & Mobile */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={footerSanctuaryImg}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/88 via-maroon-deep/78 to-maroon-deep/94" />
        <div className="bg-mandala-pattern absolute inset-0 opacity-15" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div>
              <p className="font-['Cinzel',Georgia,serif] text-xl font-bold tracking-[0.14em] text-gold-light">
                {siteConfig.brand.name}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ivory/70">
                {t.brand.practitionerName} &bull; {t.brand.serviceArea}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ivory/75">{t.footer.description}</p>
            {configuredSocials.length > 0 ? (
              <div className="flex items-center gap-3 pt-1">
                {configuredSocials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-gold/35 px-3.5 py-1.5 text-xs font-medium text-gold-light hover:bg-gold/15 transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-xs text-ivory/55 italic">{t.footer.socialNote}</p>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light mb-4">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-ivory/80 hover:text-gold-light transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light mb-4">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              {localizedServices
                .filter((service) => service.featured)
                .map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-ivory/80 hover:text-gold-light transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="inline-block pt-1 text-xs font-semibold uppercase tracking-wider text-gold hover:text-gold-light"
                >
                  {t.footer.viewAll}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-start gap-2.5 text-ivory/85 hover:text-gold-light transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {t.footer.uaePrefix} {siteConfig.contact.phone.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={getIndiaPhoneHref()}
                  className="inline-flex items-start gap-2.5 text-ivory/85 hover:text-gold-light transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {t.footer.indiaPrefix} {siteConfig.contact.indiaPhone.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-ivory/85 hover:text-gold-light transition-colors"
                >
                  <MessageCircle
                    className="h-4 w-4 text-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    {t.footer.whatsappPrefix} {siteConfig.contact.phone.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={getEmailHref()}
                  className="inline-flex items-start gap-2.5 text-ivory/85 hover:text-gold-light transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{siteConfig.contact.email.address}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-ivory/75">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.brand.serviceArea}</span>
              </li>
              <li className="flex items-start gap-2.5 text-ivory/75">
                <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.brand.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-gold/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/65">
          <p>
            &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.name} &mdash;{' '}
            {t.brand.practitionerName}. {t.footer.rights}
          </p>
          <p>{t.brand.category}</p>
        </div>
      </div>
    </footer>
  );
}
