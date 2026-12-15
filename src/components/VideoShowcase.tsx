import { useRef, useState } from "react";
import { Maximize, MessageCircle, Volume2, VolumeX } from "lucide-react";
import { site } from "../config/site";
import { useInView } from "../hooks/useInView";
import { openWhatsApp } from "../utils/whatsapp";

export default function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <section id="video" className="scroll-mt-20 bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div ref={ref} className={`reveal ${inView ? "is-visible" : ""} mx-auto max-w-6xl text-center`}>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-red sm:text-sm">Darshan</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">Watch the Sacred Tarapith Darshan</h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-red" aria-hidden="true" />

        {/* Never taller than 80% of the screen height; full width on phones */}
        <div className="relative mx-auto mt-8 w-full overflow-hidden rounded-2xl border-2 border-brand-red bg-black shadow-xl shadow-brand-red/15">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={site.video.poster}
            className="mx-auto block max-h-[80vh] w-full object-contain"
          >
            <source src={site.video.src} type="video/mp4" />
          </video>

          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-sm font-medium text-ink shadow transition hover:bg-white"
            >
              {muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
              <span className="hidden sm:inline">{muted ? "Unmute" : "Mute"}</span>
            </button>
            <button
              onClick={() => videoRef.current?.requestFullscreen?.()}
              aria-label="Watch video fullscreen"
              className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-sm font-medium text-ink shadow transition hover:bg-white"
            >
              <Maximize size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Fullscreen</span>
            </button>
          </div>
        </div>

        <button
          onClick={() => openWhatsApp()}
          className="btn-shine mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 font-semibold text-white transition hover:scale-[1.02] sm:w-auto"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Inquire on WhatsApp
        </button>
      </div>
    </section>
  );
}
