import { useState, type CSSProperties } from "react";
import { ChevronDown, Compass, Flame, Landmark, MessageCircle, Sparkles, type LucideIcon } from "lucide-react";
import { site, type Service } from "../config/site";
import { useInView } from "../hooks/useInView";
import { openWhatsApp } from "../utils/whatsapp";
import ImageDropZone from "./ImageDropZone";

const icons: Record<string, LucideIcon> = {
  history: Landmark,
  puja: Sparkles,
  joggo: Flame,
  tour: Compass,
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [open, setOpen] = useState(false);
  const Icon = icons[service.id] ?? Sparkles;

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} flex flex-col overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm transition hover:border-brand-red hover:shadow-lg hover:shadow-brand-red/10`}
      style={{ "--delay": `${index * 100}ms` } as CSSProperties}
    >
      <ImageDropZone label={service.title} src={service.image} className="aspect-[4/3] w-full rounded-none border-0 border-b-2" />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blush text-brand-red">
          <Icon size={22} aria-hidden="true" />
        </div>
        <h3 className="font-serif text-xl font-semibold leading-snug text-ink">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{service.summary}</p>

        {/* Expandable detail area */}
        <div className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <div className="overflow-hidden">
            <div className="mt-4 space-y-3 border-t border-brand-line pt-4 text-sm leading-relaxed text-ink">
              {service.details.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-brand-red hover:underline"
        >
          {open ? "Show less" : "View details"}
          <ChevronDown size={16} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>

        <button
          onClick={() => openWhatsApp(service.message)}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
        >
          <MessageCircle size={16} aria-hidden="true" />
          Inquire on WhatsApp
        </button>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">Our Seva & Services</h2>
          <p className="mt-3 text-muted">Tap "View details" on any service to read more.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
