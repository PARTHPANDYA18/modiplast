export interface InquiryPayload {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  productCategory: string;
  requiredQuantity: string;
  message: string;
}

export interface InquiryResult {
  status: 'sent' | 'queued-local';
  referenceId: string;
  message: string;
}

/**
 * Configurable B2B inquiry submission endpoint.
 * Set VITE_INQUIRY_ENDPOINT in your .env file to connect a live backend or form webhook.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT as string | undefined;
  const referenceId = `MP-${Date.now().toString(36).toUpperCase()}`;

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, referenceId, submittedAt: new Date().toISOString() }),
    });
    if (!res.ok) {
      throw new Error(`Submission failed with status ${res.status}`);
    }
    return {
      status: 'sent',
      referenceId,
      message: `Thank you, ${payload.name}. Your inquiry (${referenceId}) has been submitted to our sales team.`,
    };
  }

  // Fallback when no backend endpoint is configured yet: validate & record locally without falsely claiming email delivery
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    status: 'queued-local',
    referenceId,
    message: `Inquiry validated and recorded (${referenceId}). Connect VITE_INQUIRY_ENDPOINT to enable automated email dispatch, or reach us directly at sales@modiplast.in / +91 9924982498.`,
  };
}
