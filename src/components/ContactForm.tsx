import { useState, useEffect, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Mail,
  Info,
} from 'lucide-react';
import { servicesData } from '../data/services';
import {
  submitEnquiry,
  EnquiryPayload,
  EnquiryResult,
} from '../services/enquiryService';
import { getWhatsAppHref, getEmailHref, siteConfig } from '../config/siteConfig';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

const serviceOptions = [
  ...servicesData.map((s) => s.title),
  'General Enquiry / Muhurat Guidance',
];

export function ContactForm() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') ?? '';

  const [form, setForm] = useState<EnquiryPayload>({
    fullName: '',
    email: '',
    phone: '',
    service: serviceOptions.includes(preselectedService) ? preselectedService : '',
    preferredDate: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<EnquiryResult | null>(null);

  useEffect(() => {
    if (preselectedService && serviceOptions.includes(preselectedService)) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const cleanedPhone = form.phone.replace(/[\s()-]/g, '');
    if (!cleanedPhone || !/^\+?\d{7,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid UAE or international phone number.';
    }
    if (!form.service) {
      nextErrors.service = 'Please select a service.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitEnquiry(form);
      setResult(response);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while submitting your enquiry.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildSummaryText = () => {
    return [
      `Namaste ${siteConfig.brand.practitionerName} ji,`,
      `I would like to submit an enquiry to ${siteConfig.brand.name}:`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      form.preferredDate ? `Preferred Date: ${form.preferredDate}` : '',
      `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleReset = () => {
    setResult(null);
    setSubmitError(null);
    setErrors({});
    setForm({
      fullName: '',
      email: '',
      phone: '',
      service: '',
      preferredDate: '',
      message: '',
    });
  };

  if (result) {
    const isPreview = result.status === 'static-preview';

    return (
      <div className="rounded-2xl border border-gold/45 bg-ivory-soft p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-3.5">
          {isPreview ? (
            <Info className="h-6 w-6 text-burgundy shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2
              className="h-6 w-6 text-[#1F7A4D] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          )}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-maroon">
              {isPreview ? 'Enquiry Prepared — Choose Direct Delivery' : 'Enquiry Submitted'}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-charcoal-muted leading-relaxed">
              {result.message}
            </p>
            {result.status === 'submitted' && result.referenceId && (
              <p className="mt-2 text-xs font-medium text-burgundy">
                Reference ID: {result.referenceId}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-ivory-warm/70 border border-gold/30 p-4 text-xs sm:text-sm text-charcoal space-y-1">
          <p>
            <strong>Name:</strong> {form.fullName}
          </p>
          <p>
            <strong>Service:</strong> {form.service}
          </p>
          {form.preferredDate && (
            <p>
              <strong>Preferred Date:</strong> {form.preferredDate}
            </p>
          )}
          <p>
            <strong>Phone:</strong> {form.phone}
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
          <a
            href={getWhatsAppHref(buildSummaryText())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F7A4D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#19653F] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>

          <a
            href={`${getEmailHref(`${form.service} Enquiry - ${form.fullName}`)}&body=${encodeURIComponent(
              buildSummaryText(),
            )}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory border border-gold/40 hover:bg-burgundy transition-colors"
          >
            <Mail className="h-4 w-4 text-gold-light" aria-hidden="true" />
            <span>Open in Email App</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center rounded-full border border-gold/50 px-5 py-3 text-sm font-medium text-maroon hover:bg-ivory-warm transition-colors"
          >
            Edit or New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-gold/35 bg-ivory-soft p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-maroon">
          Send an Enquiry
        </h3>
        <p className="mt-1.5 text-sm text-charcoal-muted">
          Share your service interest and preferred dates. We welcome enquiries from across
          Dubai and the UAE.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-charcoal mb-1.5"
          >
            Full Name <span className="text-burgundy">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            placeholder="Your full name"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/50 focus:border-maroon focus:outline-none ${
              errors.fullName ? 'border-red-500' : 'border-gold/40'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-charcoal mb-1.5"
          >
            Email Address <span className="text-burgundy">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="you@example.com"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/50 focus:border-maroon focus:outline-none ${
              errors.email ? 'border-red-500' : 'border-gold/40'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-charcoal mb-1.5"
          >
            Phone Number <span className="text-burgundy">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="+971 5X XXX XXXX"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/50 focus:border-maroon focus:outline-none ${
              errors.phone ? 'border-red-500' : 'border-gold/40'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        {/* Preferred Date (Optional) */}
        <div>
          <label
            htmlFor="preferredDate"
            className="block text-sm font-medium text-charcoal mb-1.5"
          >
            Preferred Date <span className="text-charcoal-muted font-normal">(Optional)</span>
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            value={form.preferredDate}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, preferredDate: e.target.value }))
            }
            className="w-full rounded-xl border border-gold/40 bg-white px-4 py-3 text-sm text-charcoal focus:border-maroon focus:outline-none"
          />
        </div>
      </div>

      {/* Select Service */}
      <div>
        <label
          htmlFor="service"
          className="block text-sm font-medium text-charcoal mb-1.5"
        >
          Select Service <span className="text-burgundy">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={form.service}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, service: e.target.value }));
            if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
          }}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal focus:border-maroon focus:outline-none ${
            errors.service ? 'border-red-500' : 'border-gold/40'
          }`}
        >
          <option value="">-- Choose a consultation or pooja service --</option>
          {serviceOptions.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </select>
        {errors.service && <p className="mt-1 text-xs text-red-700">{errors.service}</p>}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-charcoal mb-1.5"
        >
          Message <span className="text-burgundy">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Share your location in Dubai/UAE, ceremony details, or questions for Rashmin Pandit..."
          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/50 focus:border-maroon focus:outline-none ${
            errors.message ? 'border-red-500' : 'border-gold/40'
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-sm sm:text-base font-semibold text-ivory border border-gold/45 shadow-sm hover:bg-burgundy disabled:opacity-65 disabled:cursor-not-allowed transition-all"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Validating Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>

        <p className="text-xs text-charcoal-muted">
          Frontend preview mode &mdash; ready for Cloudflare Worker + Resend/Brevo API.
        </p>
      </div>
    </form>
  );
}
