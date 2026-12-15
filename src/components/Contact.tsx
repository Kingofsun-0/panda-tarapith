import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { site } from "../config/site";
import { openWhatsApp } from "../utils/whatsapp";

interface FormState {
  name: string;
  topic: string;
  date: string;
  message: string;
}

const emptyForm: FormState = { name: "", topic: "", date: "", message: "" };

const inputClass =
  "w-full rounded-lg border border-brand-line bg-white px-4 py-3 text-ink placeholder:text-muted/70 outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/20";

export function InquiryForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const today = new Date().toISOString().split("T")[0];
  const topics = [...site.services.map((s) => s.title), "General inquiry"];

  const update = (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found: typeof errors = {};
    if (!form.name.trim()) found.name = "Please enter your name.";
    if (!form.topic) found.topic = "Please choose a service or topic.";
    if (form.message.trim().length < 10) found.message = "Please write at least 10 characters.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const lines = [
      "Namaskar, I would like to make an inquiry.",
      `Name: ${form.name.trim()}`,
      `Topic: ${form.topic}`,
      form.date ? `Preferred date: ${form.date}` : null,
      `Message: ${form.message.trim()}`,
    ].filter(Boolean);

    openWhatsApp(lines.join("\n"));
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-brand-blush/40 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center font-serif text-3xl font-semibold text-ink sm:text-4xl">Send a Quick Inquiry</h2>
        <p className="mt-3 text-center text-muted">Your message opens in WhatsApp, ready to send.</p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 space-y-5 rounded-2xl border border-brand-line bg-white p-5 shadow-sm sm:p-8"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">Name</label>
            <input id="name" value={form.name} onChange={update("name")} className={inputClass} placeholder="Your full name" />
            {errors.name && <p className="mt-1 text-sm text-brand-red">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="topic" className="mb-2 block text-sm font-medium text-ink">Service / Topic</label>
            <select id="topic" value={form.topic} onChange={update("topic")} className={inputClass}>
              <option value="">Select a topic</option>
              {topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.topic && <p className="mt-1 text-sm text-brand-red">{errors.topic}</p>}
          </div>

          <div>
            <label htmlFor="date" className="mb-2 block text-sm font-medium text-ink">Preferred Date</label>
            <input id="date" type="date" min={today} value={form.date} onChange={update("date")} className={inputClass} />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">Message</label>
            <textarea
              id="message"
              rows={4}
              value={form.message}
              onChange={update("message")}
              className={inputClass}
              placeholder="Tell us briefly what you need"
            />
            {errors.message && <p className="mt-1 text-sm text-brand-red">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-wa px-6 py-3 font-semibold text-white transition hover:brightness-95"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Send via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}

export function SocialStrip() {
  return (
    <section id="social-media" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-serif text-3xl font-semibold text-ink sm:text-4xl">Follow Along</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-brand-line bg-white px-5 py-6 font-semibold text-ink transition hover:border-brand-red hover:text-brand-red"
            >
              {s.label}
              <ArrowUpRight size={18} className="text-brand-red transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
