import Image from "next/image";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <Parallax
        speed={0.3}
        className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-[55%_45%_40%_60%/45%_55%_50%_50%] bg-sage/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:items-center md:px-8">
        <Reveal className="relative mx-auto max-w-sm md:mx-0">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3rem_1rem_3rem_1rem] shadow-[0_30px_60px_-20px_rgba(74,59,53,0.35)]">
            <Image
              src="https://picsum.photos/seed/bb-about1/560/680"
              alt="Founder arranging flowers at the studio table"
              fill
              sizes="(min-width: 768px) 24rem, 80vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-8 -bottom-10 h-36 w-36 overflow-hidden rounded-[2rem] border-4 border-surface shadow-[0_20px_40px_-16px_rgba(74,59,53,0.4)] rotate-[5deg] sm:h-44 sm:w-44 transition-transform duration-500 ease-soft hover:rotate-0 hover:scale-105">
            <Image
              src="https://picsum.photos/seed/bb-about2/300/300"
              alt="Close up of hands tying a bouquet"
              fill
              sizes="11rem"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
            The Artist
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            Hi, I&apos;m Maren —{" "}
            <em className="not-italic font-script italic text-terracotta">
              founder &amp; lead stylist
            </em>
          </h2>
          <p className="mt-6 font-sans leading-relaxed text-ink-soft">
            Bloom &amp; Blush started at my kitchen table in 2018, styling
            friends&apos; hair before nights out and tying leftover market
            flowers into bouquets for their doors. It grew into a studio
            because people kept asking for both — the polish and the petals.
          </p>
          <p className="mt-4 font-sans leading-relaxed text-ink-soft">
            These days I lead a small team of stylists, makeup artists and
            florists who all share one rule: nothing here should feel stiff.
            Not the appointments, not the florals, not the photos on this
            page.
          </p>
          <p className="mt-8 font-script text-3xl italic text-ink">
            Maren Ellery
          </p>
        </Reveal>
      </div>
    </section>
  );
}
