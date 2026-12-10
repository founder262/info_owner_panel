export type SubmissionChannel = 'email' | 'whatsapp';

export const CONTACT_EMAIL = 'contact@rez1.in';
export const WHATSAPP_NUMBER = '917338869230';
export const WHATSAPP_DISPLAY = '+91 73388 69230';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return WHATSAPP_BASE_URL;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
