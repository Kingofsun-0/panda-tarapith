import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { site } from "../config/site";
import { openWhatsApp } from "../utils/whatsapp";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Blog", href: "#blog" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" className="flex items-center gap-2 font-serif text-xl font-semibold text-ink sm:text-2xl">
          <span className="inline-block h-3 w-3 rotate-45 bg-brand-red" aria-hidden="true" />
          {site.brandName}
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-ink lg:flex" aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-brand-red">
              {link.label}
            </a>
          ))}
          <button
            onClick={() => openWhatsApp()}
            className="inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2 font-semibold text-white transition hover:brightness-95"
          >
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp Inquiry
          </button>
        </nav>

        <button
          className="rounded-md p-2 text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-line bg-white px-4 pb-5 pt-2 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="border-b border-brand-line py-3 font-medium text-ink hover:text-brand-red"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            onClick={() => {
              close();
              openWhatsApp();
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-wa px-4 py-3 font-semibold text-white"
          >
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp Inquiry
          </button>
        </div>
      )}
    </header>
  );
}
