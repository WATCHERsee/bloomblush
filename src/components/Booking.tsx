"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

const inputClass =
  "mt-2 w-full rounded-2xl border border-ink/10 bg-surface-2/80 px-4 py-3 font-sans text-sm text-ink placeholder:text-ink-soft/60 outline-none transition-all duration-[350ms] ease-soft focus:border-terracotta focus:shadow-[0_0_0_4px_rgba(216,148,120,0.15)]";

export default function Booking() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sent");
  }

  return (
    <section id="booking" className="relative overflow-hidden py-24 md:py-32">
      <Parallax
        speed={0.2}
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-[50%_50%_60%_40%/40%_60%_40%_60%] bg-lavender/40 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1fr_1.1fr] md:px-8">
        <Reveal>
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
            Let&apos;s Get You Booked
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            Come sit with us for a while
          </h2>
          <p className="mt-4 max-w-sm font-sans text-ink-soft">
            Tell us a little about what you need and we&apos;ll follow up
            within one business day. For weddings, the sooner the better.
          </p>

          <ul className="mt-10 space-y-5">
            {[
              ["Studio", "142 Maple & Fern Lane, Riverside"],
              ["Hours", "Tue–Sat, 9am–6pm"],
              ["Reach us", "hello@bloomandblush.studio"],
            ].map(([label, value]) => (
              <li key={label} className="flex gap-4 border-b border-ink/10 pb-4">
                <strong className="w-24 shrink-0 font-display text-sm font-semibold text-ink">
                  {label}
                </strong>
                <span className="font-sans text-sm text-ink-soft">{value}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <form
            onSubmit={handleSubmit}
            className="rounded-[2.5rem] bg-surface-2/80 p-8 shadow-[0_30px_60px_-24px_rgba(74,59,53,0.3)] md:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="font-sans text-xs font-medium uppercase tracking-wide text-ink-soft">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  required
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="font-sans text-xs font-medium uppercase tracking-wide text-ink-soft">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@email.com"
                  required
                  className={inputClass}
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="font-sans text-xs font-medium uppercase tracking-wide text-ink-soft">
                I&apos;m interested in
              </span>
              <select name="service" className={inputClass}>
                <option>Hair styling &amp; colour</option>
                <option>Makeup artistry</option>
                <option>Event floral design</option>
                <option>Custom bouquet</option>
                <option>A bit of everything (wedding)</option>
              </select>
            </label>

            <label className="mt-5 block">
              <span className="font-sans text-xs font-medium uppercase tracking-wide text-ink-soft">
                Tell us about your day
              </span>
              <textarea
                name="message"
                rows={4}
                placeholder="Date, vibe, anything you're dreaming up..."
                className={`${inputClass} resize-none`}
              />
            </label>

            <button
              type="submit"
              className="mt-7 w-full rounded-full bg-terracotta px-7 py-3.5 font-sans text-sm font-medium text-cream shadow-[0_10px_24px_-8px_rgba(216,148,120,0.6)] transition-all duration-[400ms] ease-soft hover:-translate-y-0.5 hover:bg-[#c37f60] hover:shadow-[0_16px_30px_-8px_rgba(216,148,120,0.7)] dark:shadow-[0_10px_30px_-6px_rgba(226,166,132,0.55)] dark:hover:shadow-[0_16px_36px_-8px_rgba(226,166,132,0.7)]"
            >
              Send Booking Request
            </button>

            <p
              aria-live="polite"
              className={`mt-4 text-center font-sans text-sm text-sage-deep transition-opacity duration-[400ms] ease-soft ${
                status === "sent" ? "opacity-100" : "opacity-0"
              }`}
            >
              Thank you — we&apos;ll be in touch within one business day. 🌿
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
