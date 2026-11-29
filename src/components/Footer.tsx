import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import {
  siteConfig,
  getPhoneHref,
  getIndiaPhoneHref,
  getWhatsAppHref,
  getEmailHref,
} from '../config/siteConfig';
import { servicesData } from '../data/services';

export function Footer() {
  const configuredSocials = siteConfig.socialLinks.filter((s) => s.isConfigured && s.url);

  return (
    <footer className="bg-maroon-deep text-ivory/85 border-t border-gold/30 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div>
              <p className="font-['Cinzel',Georgia,serif] text-xl font-bold tracking-[0.14em] text-gold-light">
                {siteConfig.brand.name}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ivory/70">
                {siteConfig.brand.practitionerName} &bull; Dubai, UAE
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ivory/75">
              Authentic Vedic Astrology consultations, Marriage Matching (Kundali Milan),
              and traditional Hindu Pooja &amp; religious ceremonies served with devotion
              across Dubai and the UAE.
            </p>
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
              <p className="text-xs text-ivory/55 italic">
                Social profile links can be added in central site configuration.
              </p>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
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
              Sacred Services
            </h3>
            <ul className="space-y-2 text-sm">
              {servicesData.slice(0, 6).map((service) => (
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
                  View All 9 Services &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light mb-4">
              Contact &amp; Enquiries
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-start gap-2.5 text-ivory/85 hover:text-gold-light transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>UAE: {siteConfig.contact.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={getIndiaPhoneHref()}
                  className="inline-flex items-start gap-2.5 text-ivory/85 hover:text-gold-light transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>India: {siteConfig.contact.indiaPhone.display}</span>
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
                  <span>WhatsApp: {siteConfig.contact.phone.display}</span>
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
                <span>{siteConfig.contact.location.serviceArea}</span>
              </li>
              <li className="flex items-start gap-2.5 text-ivory/75">
                <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-gold/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/65">
          <p>
            &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.name} &mdash;{' '}
            {siteConfig.brand.practitionerName}. All rights reserved.
          </p>
          <p>{siteConfig.brand.category}</p>
        </div>
      </div>
    </footer>
  );
}
