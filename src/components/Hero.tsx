import type { CSSProperties } from "react";
import { MessageCircle, Play, Sparkles } from "lucide-react";
import { site } from "../config/site";
import { openWhatsApp } from "../utils/whatsapp";
import SplitText from "./SplitText";

// Fixed petal positions so the layout is the same on every render.
const petals = [
  { left: "6%", size: 14, duration: 14, delay: 0 },
  { left: "18%", size: 10, duration: 18, delay: 3 },
  { left: "29%", size: 16, duration: 16, delay: 7 },
  { left: "41%", size: 9, duration: 20, delay: 1 },
  { left: "53%", size: 13, duration: 15, delay: 9 },
  { left: "64%", size: 11, duration: 17, delay: 5 },
  { left: "76%", size: 15, duration: 19, delay: 2 },
  { left: "88%", size: 10, duration: 13, delay: 11 },
  { left: "94%", size: 12, duration: 21, delay: 6 },
];

const sparkles = [
  { top: "12%", left: "8%", delay: "0s" },
  { top: "70%", left: "4%", delay: "1.2s" },
  { top: "24%", right: "6%", delay: "0.6s" },
  { top: "82%", right: "10%", delay: "2s" },
];

export default function Hero() {
  const [line1, line2] = site.heroTitle;

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-white via-brand-blush to-white">
      {/* Falling hibiscus petals */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {petals.map((p, i) => (
          <span
            key={i}
            className="petal"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            } as CSSProperties}
          />
        ))}
        {sparkles.map((s, i) => (
          <Sparkles
            key={i}
            size={18}
            className="animate-twinkle absolute text-brand-red/60"
            style={{ top: s.top, left: s.left, right: s.right, animationDelay: s.delay } as CSSProperties}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
        {/* Text */}
        <div className="text-center lg:text-left">
          <span className="animate-fade-up inline-block rounded-full border border-brand-red/40 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red sm:text-sm">
            {site.badge}
          </span>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            <span className="block">
              <SplitText text={line1} startDelay={150} />
            </span>
            <span className="mt-1 block text-brand-red">
              <SplitText text={line2} startDelay={150 + line1.length * 35} />
            </span>
          </h1>

          <p className="animate-fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0" style={{ animationDelay: "0.9s" }}>
            {site.heroText}
          </p>

          {/* Video teaser card: opens the video section */}
          <a
            href="#video"
            className="animate-fade-up group mx-auto mt-8 flex max-w-md items-center gap-4 rounded-2xl border border-brand-line bg-white p-3 pr-5 text-left shadow-sm transition hover:border-brand-red hover:shadow-lg lg:mx-0"
            style={{ animationDelay: "1.1s" }}
          >
            <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
              <img src={site.artwork.goddess} alt="" className="h-full w-full object-cover" />
              <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-red text-white transition group-hover:scale-110">
                  <Play size={14} fill="currentColor" aria-hidden="true" />
                </span>
              </span>
            </span>
            <span className="text-sm font-semibold text-ink sm:text-base">
              Watch the 30-sec Tarapith darshan
              <span className="block text-xs font-normal text-muted">Live video</span>
            </span>
          </a>

          <div className="animate-fade-up mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start" style={{ animationDelay: "1.3s" }}>
            <button
              onClick={() => openWhatsApp()}
              className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-lg shadow-wa/30 transition hover:scale-[1.03] sm:w-auto"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Connect on WhatsApp
            </button>
            <a
              href="#services"
              className="inline-flex w-full items-center justify-center rounded-full border-2 border-brand-red px-7 py-3 font-semibold text-brand-red transition hover:bg-brand-red hover:text-white sm:w-auto"
            >
              Explore Puja Bidhi
            </a>
          </div>
        </div>

        {/* Artwork */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
          <div className="animate-glow absolute inset-0 rounded-full bg-brand-red/30 blur-3xl" aria-hidden="true" />
          <div className="animate-spin-slow absolute -inset-4 rounded-full border border-dashed border-brand-red/40" aria-hidden="true" />
          <div className="animate-float relative overflow-hidden rounded-[2rem] border border-brand-line bg-brand-red/5 shadow-2xl shadow-brand-red/20">
            <img
              src={site.artwork.goddess}
              alt="Maa Tara artwork: the goddess within a red hibiscus flower"
              className="animate-ken-burns h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
