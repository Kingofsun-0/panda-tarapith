import { site } from "../config/site";

export function buildWhatsAppUrl(message: string): string {
  const number = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string = site.defaultMessage): void {
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}
