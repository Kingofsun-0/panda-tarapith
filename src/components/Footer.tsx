import { ArrowUp, MessageCircle } from "lucide-react";
import { site } from "../config/site";
import { openWhatsApp } from "../utils/whatsapp";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Blog", href: "#blog" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-brand-red bg-white text-muted">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl font-semibold text-ink">{site.brandName}</p>
          <p className="mt-3 text-sm leading-relaxed">{site.tagline}.</p>
          <button
            onClick={() => openWhatsApp()}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2 text-sm font-semibold text-white transition hover:brightness-95"
          >
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp Inquiry
          </button>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-red">Navigate</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-brand-red">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-red">Seva & Inquiry</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {site.services.map((s) => (
              <li key={s.id}>
                <button onClick={() => openWhatsApp(s.message)} className="text-left transition hover:text-brand-red">
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-red">Visit & Connect</h3>
          <p className="mt-4 text-sm">{site.panda.location}</p>
          <p className="mt-2 text-sm">{site.panda.hours}</p>
          <a href={`tel:${site.contact.phoneTel}`} className="mt-2 block text-sm font-semibold text-brand-red hover:underline">
            {site.contact.phoneDisplay}
          </a>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-md border border-brand-line px-3 py-1.5 transition hover:border-brand-red hover:text-brand-red"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {site.brandName}. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-brand-line px-4 py-2 transition hover:border-brand-red hover:text-brand-red"
          >
            <ArrowUp size={14} aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <button
      onClick={() => openWhatsApp()}
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-lg transition hover:scale-105 sm:right-6"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <MessageCircle size={26} aria-hidden="true" />
    </button>
  );
}
