import { site } from "../config/site";

export default function Marquee() {
  // Items are rendered twice so the loop moves seamlessly.
  const items = [...site.ticker, ...site.ticker];

  return (
    <div className="overflow-hidden bg-brand-red py-3 text-white" aria-label="Highlights">
      <div className="animate-marquee flex w-max items-center whitespace-nowrap font-serif text-base tracking-wide sm:text-lg">
        {items.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-5">{item}</span>
            <span className="text-white/60" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
