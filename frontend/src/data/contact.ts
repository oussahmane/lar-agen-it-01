/**
 * Official DZ IT contact details.
 *
 * Leave a field empty until the official value is confirmed.
 * Do not invent an email, phone number, WhatsApp number, address,
 * coordinates, or Google Maps URL.
 *
 * Required values:
 * - email
 * - phones[].display and phones[].tel
 * - whatsapp.display and whatsapp.e164 (international format, e.g. 213XXXXXXXXX)
 * - address.lines
 * - mapsEmbedUrl and/or address (used to build the Maps search)
 * - mapsOpenUrl (optional if address is set)
 */

export type ContactPhone = {
  display: string;
  tel: string;
  label?: string;
};

export type ContactAddress = {
  lines: string[];
};

export const companyContact = {
  email: "",
  phones: [] as ContactPhone[],
  whatsapp: {
    display: "",
    e164: "",
  },
  address: {
    lines: [],
  } as ContactAddress,
  mapsEmbedUrl: "",
  mapsOpenUrl: "",
};

export function isConfigured(value: string | undefined | null): boolean {
  return Boolean(value && value.trim());
}

export function getMapsSearchQuery(): string {
  return companyContact.address.lines.map((line) => line.trim()).filter(Boolean).join(", ");
}

export function getMapsEmbedUrl(locale: string): string {
  if (isConfigured(companyContact.mapsEmbedUrl)) {
    return companyContact.mapsEmbedUrl.trim();
  }

  const query = getMapsSearchQuery();
  if (!query) return "";

  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&hl=${encodeURIComponent(locale)}&z=15&output=embed`;
}

export function getMapsOpenUrl(): string {
  if (isConfigured(companyContact.mapsOpenUrl)) {
    return companyContact.mapsOpenUrl.trim();
  }

  const query = getMapsSearchQuery();
  if (!query) return "";

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getWhatsAppUrl(message: string): string {
  const digits = companyContact.whatsapp.e164.replace(/\D/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getMailtoUrl(): string {
  return isConfigured(companyContact.email) ? `mailto:${companyContact.email.trim()}` : "";
}

export function getTelUrl(phone: ContactPhone): string {
  const value = phone.tel.trim() || phone.display.trim();
  return value ? `tel:${value.replace(/\s+/g, "")}` : "";
}
