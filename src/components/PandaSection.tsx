import type { CSSProperties, ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { site } from "../config/site";
import { useInView } from "../hooks/useInView";
import { openWhatsApp } from "../utils/whatsapp";
import ImageDropZone from "./ImageDropZone";

function DetailItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-brand-line bg-white p-4">
      <dt className="text-xs font-semibold uppercase tracking-widest text-brand-red">{label}</dt>
      <dd className="mt-2 text-ink">{children}</dd>
    </div>
  );
}

export function DevotionalBanner() {
  const { ref, inView } = useInView<HTMLElement>(0.25);

  return (
    <section ref={ref} className="bg-brand-red px-4 py-16 sm:px-6 sm:py-20" aria-label="Devotional lines">
      <div className="mx-auto max-w-3xl space-y-5 text-center">
        {site.devotionalLines.map((line, i) => (
          <p
            key={i}
            className={`reveal ${inView ? "is-visible" : ""} font-serif text-xl leading-snug text-white sm:text-3xl`}
            style={{ "--delay": `${i * 300}ms` } as CSSProperties}
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}

export default function PandaSection() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const { panda } = site;

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div
        ref={ref}
        className={`reveal ${inView ? "is-visible" : ""} mx-auto grid max-w-6xl grid-cols-1 gap-8 rounded-2xl border border-brand-line bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-5`}
      >
        <div className="lg:col-span-2">
          <ImageDropZone label="Panda portrait" src={panda.photo} className="aspect-[4/5] w-full" />
        </div>

        <div className="lg:col-span-3">
          <span className="inline-block rounded-full bg-brand-red px-4 py-1 text-xs font-semibold uppercase tracking-widest text-white">
            {panda.badge}
          </span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-ink sm:text-4xl">{panda.fullName}</h2>

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DetailItem label="Lineage">{panda.lineage}</DetailItem>
            <DetailItem label="Languages">{panda.languages.join(", ")}</DetailItem>
            <DetailItem label="Services">
              <ul className="list-disc space-y-1 pl-5">
                {panda.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </DetailItem>
            <DetailItem label="Availability">{panda.hours}</DetailItem>
            <DetailItem label="Location">{panda.location}</DetailItem>
            <DetailItem label="Contact">
              <a href={`tel:${site.contact.phoneTel}`} className="font-semibold text-brand-red hover:underline">
                {site.contact.phoneDisplay}
              </a>
            </DetailItem>
          </dl>

          <button
            onClick={() =>
              openWhatsApp(`Namaskar ${panda.fullName}, I would like to inquire about your seva services at Tarapith.`)
            }
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wa px-6 py-3 font-semibold text-white transition hover:brightness-95 sm:w-auto"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Message Panda on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
