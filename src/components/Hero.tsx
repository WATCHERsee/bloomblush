import Image from "next/image";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32"
    >
      <Parallax
        speed={0.15}
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-blush blur-2xl md:h-[28rem] md:w-[28rem]"
      />
      <Parallax
        speed={0.25}
        className="pointer-events-none absolute -right-16 top-40 h-64 w-64 rounded-[55%_45%_40%_60%/45%_55%_50%_50%] bg-sage/40 blur-2xl md:h-96 md:w-96"
      />

      <div className="pointer-events-none absolute left-[8%] top-24 h-4 w-4 animate-none [animation:drift_9s_var(--ease-soft)_infinite]">
        <span className="petal block h-4 w-4" />
      </div>
      <div className="pointer-events-none absolute right-[14%] top-64 h-3 w-3">
        <span className="petal block h-3 w-3" style={{ animationDelay: "2s" }} />
      </div>
      <div className="pointer-events-none absolute left-[22%] bottom-10 h-5 w-5">
        <span className="petal block h-5 w-5" style={{ animationDelay: "4.5s" }} />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:items-center md:px-8">
        <Reveal>
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
            Beauty &amp; Floral Studio
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.08] text-ink md:text-6xl">
            A little{" "}
            <em className="font-script font-medium not-italic text-terracotta italic">
              softness
            </em>
            <br />
            for your big moments
          </h1>
          <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-ink-soft">
            Hair, makeup, and hand-tied florals — crafted in one warm studio
            for brides, events, and everyday glow-ups. We treat every
            appointment like a small celebration.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="rounded-full bg-terracotta px-7 py-3.5 font-sans text-sm font-medium text-cream shadow-[0_10px_24px_-8px_rgba(216,148,120,0.6)] transition-all duration-[400ms] ease-soft hover:-translate-y-0.5 hover:bg-[#c37f60] hover:shadow-[0_16px_30px_-8px_rgba(216,148,120,0.7)] dark:shadow-[0_10px_30px_-6px_rgba(226,166,132,0.55)] dark:hover:shadow-[0_16px_36px_-8px_rgba(226,166,132,0.7)]"
            >
              Reserve Your Visit
            </a>
            <a
              href="#gallery"
              className="rounded-full border border-ink/15 px-7 py-3.5 font-sans text-sm font-medium text-ink transition-all duration-[400ms] ease-soft hover:-translate-y-0.5 hover:border-sage hover:bg-sage/10"
            >
              View the Mood Board
            </a>
          </div>

          <div className="mt-12 flex gap-10">
            {[
              ["7+", "years in bloom"],
              ["420+", "happy clients"],
              ["120+", "weddings styled"],
            ].map(([num, label]) => (
              <div key={label}>
                <strong className="block font-display text-2xl font-semibold text-ink">
                  {num}
                </strong>
                <span className="text-xs text-ink-soft">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150} className="relative">
          <div className="relative mx-auto max-w-sm">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3rem_1.5rem_3rem_1.5rem] shadow-[0_30px_60px_-20px_rgba(74,59,53,0.35)]">
              <Image
                src="https://picsum.photos/seed/bloomblush-hero1/700/860"
                alt="Stylist arranging a client's hair in a sunlit studio"
                fill
                sizes="(min-width: 768px) 24rem, 80vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-10 -left-10 h-40 w-40 overflow-hidden rounded-[2rem_1rem_2rem_1rem] border-4 border-surface shadow-[0_20px_40px_-16px_rgba(74,59,53,0.4)] rotate-[-4deg] sm:h-48 sm:w-48">
              <Image
                src="https://picsum.photos/seed/bloomblush-hero2/420/420"
                alt="Fresh hand-tied bouquet of blush roses and sage foliage"
                fill
                sizes="12rem"
                className="object-cover"
              />
            </div>
            <div className="absolute -top-6 -right-6 rotate-[4deg] rounded-2xl bg-surface px-4 py-3 font-display shadow-[0_16px_30px_-12px_rgba(74,59,53,0.3)]">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-ink-soft">
                Est. 2018
              </span>
              <em className="not-italic font-script text-lg italic text-terracotta">
                Studio &amp; Petal Bar
              </em>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
