/**
 * Enquiry Submission Service
 *
 * Designed to integrate cleanly with a future Cloudflare Worker + Resend/Brevo backend.
 * Set `VITE_ENQUIRY_API_URL` in your deployment environment when the Worker endpoint is ready.
 *
 * In the initial static version (when no endpoint is configured), this module does NOT
 * pretend an email was sent; it validates and returns a `static-preview` status so the UI
 * can guide the visitor to send their enquiry via WhatsApp or their email client.
 */

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate?: string;
  message: string;
}

export type EnquiryResult =
  | {
      status: 'submitted';
      referenceId?: string;
      message: string;
    }
  | {
      status: 'static-preview';
      message: string;
    };

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  const endpoint = import.meta.env.VITE_ENQUIRY_API_URL as string | undefined;

  if (!endpoint || endpoint.trim() === '') {
    // Brief artificial pause so loading UI feedback is clearly visible and accessible
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      status: 'static-preview',
      message:
        'Your enquiry details have been validated. Automated email delivery is not yet connected on this static preview—please complete your submission directly via WhatsApp or your email app below.',
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      submittedAt: new Date().toISOString(),
      source: 'jahnavi-astrology-web',
    }),
  });

  if (!response.ok) {
    let errorDetail = 'Unable to send your enquiry right now. Please try WhatsApp or call us directly.';
    try {
      const data = (await response.json()) as { error?: string };
      if (data?.error) errorDetail = data.error;
    } catch {
      // Fallback to generic message
    }
    throw new Error(errorDetail);
  }

  const result = (await response.json().catch(() => ({}))) as { referenceId?: string };

  return {
    status: 'submitted',
    referenceId: result.referenceId,
    message: 'Thank you. Your enquiry has been received by JAHNAVI Astrology.',
  };
}
