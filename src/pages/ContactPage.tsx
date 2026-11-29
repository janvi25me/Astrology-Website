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
import { usePageSEO } from '../utils/seo';

export function ContactPage() {
  usePageSEO({
    title: `Contact Us | ${siteConfig.brand.name} — Dubai, UAE`,
    description: `Contact ${siteConfig.brand.practitionerName} at ${siteConfig.brand.name} in Dubai, UAE. Call, message on WhatsApp, or submit an enquiry form for Vedic astrology and Hindu pooja services.`,
    path: '/contact',
  });

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="bg-maroon-radial text-ivory py-16 sm:py-20 border-b border-gold/35 relative overflow-hidden">
        <div className="bg-mandala-pattern absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light mb-3">
            Get in Touch
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            Book a Consultation or Pooja
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-ivory/85 leading-relaxed">
            Connect directly with {siteConfig.brand.practitionerName} for Vedic astrology
            appointments, auspicious Muhurat queries, and ceremony bookings across Dubai
            and the UAE.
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
                    {siteConfig.brand.name}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-ivory">
                    Contact Details
                  </h2>
                  <p className="mt-2 text-sm text-ivory/80 leading-relaxed">
                    Reach us directly by phone, WhatsApp, or email. Consultations and
                    pooja bookings are scheduled by appointment.
                  </p>
                </div>

                <div className="space-y-4 pt-1">
                  {/* Phone */}
                  <a
                    href={getPhoneHref()}
                    className="flex items-start gap-3.5 rounded-xl border border-gold/30 bg-maroon/50 p-4 hover:border-gold transition-colors"
                  >
                    <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold-light font-semibold">
                        Phone Call (UAE)
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-ivory">
                        {siteConfig.contact.phone.display}
                      </p>
                    </div>
                  </a>

                  {/* WhatsApp */}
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
                        WhatsApp Consultation (UAE)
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
                        {siteConfig.contact.indiaPhone.label}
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
                        Email Address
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
                      <p className="font-semibold text-gold-light">
                        {siteConfig.contact.location.serviceArea}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-ivory/75 leading-relaxed">
                        {siteConfig.contact.location.addressNote}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>{siteConfig.contact.hours}</span>
                  </div>
                </div>
              </div>

              {/* Consultation Note */}
              <div className="rounded-2xl border border-gold/35 bg-ivory-warm/70 p-5 text-xs sm:text-sm text-charcoal-muted flex items-start gap-3">
                <Info className="h-5 w-5 text-burgundy shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>UAE &amp; Online Appointments:</strong> For fast scheduling, call
                  or message on WhatsApp at{' '}
                  <span className="font-semibold text-maroon">
                    {siteConfig.contact.phone.display}
                  </span>
                  . Alternate India contact:{' '}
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
