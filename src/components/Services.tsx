import Reveal from "./Reveal";
import Parallax from "./Parallax";
import { HairIcon, MakeupIcon, FloralIcon, BouquetIcon, ArrowIcon } from "./icons";

const SERVICES = [
  {
    icon: HairIcon,
    title: "Hair Styling & Colour",
    copy: "Cuts, balayage, and updos tailored to how you actually want to feel — polished, undone, or somewhere lovely in between.",
    hoverClass:
      "hover:-translate-y-1 hover:scale-[1.03] hover:-rotate-1 hover:shadow-[0_24px_45px_-16px_rgba(216,148,120,0.45)]",
  },
  {
    icon: MakeupIcon,
    title: "Makeup Artistry",
    copy: "Everyday glow to full bridal glam — long-wear formulas, soft blending, and a face that still looks like you.",
    hoverClass:
      "hover:-translate-y-1 hover:scale-[1.03] hover:rotate-1 hover:shadow-[0_24px_45px_-16px_rgba(216,148,120,0.45)]",
  },
  {
    icon: FloralIcon,
    title: "Event Floral Design",
    copy: "Ceremony arches, table runners, and installations designed around your palette and the story of your day.",
    hoverClass:
      "hover:-translate-y-1 hover:scale-[1.03] hover:-rotate-1 hover:shadow-[0_24px_45px_-16px_rgba(216,148,120,0.45)]",
  },
  {
    icon: BouquetIcon,
    title: "Custom Bouquets",
    copy: "Hand-tied to order for anniversaries, proposals, or just because — wrapped in kraft, ribbon, and a handwritten note.",
    hoverClass:
      "hover:-translate-y-1 hover:scale-[1.03] hover:rotate-1 hover:shadow-[0_24px_45px_-16px_rgba(216,148,120,0.45)]",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <Parallax
        speed={0.2}
        className="pointer-events-none absolute right-[-6rem] top-1/3 h-72 w-72 rounded-[50%_50%_40%_60%/60%_40%_60%_40%] bg-lavender/40 blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
            What We Do
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-ink md:text-5xl">
            Services with a bit of personality
          </h2>
          <p className="mt-4 font-sans text-ink-soft">
            Every service is a little different because every client is. Pick
            one, or blend a few for your big day.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 100} className={i % 2 === 1 ? "sm:translate-y-6" : ""}>
              <article
                className={`group relative h-full rounded-[2rem] border border-ink/5 bg-surface-2/70 p-8 shadow-[0_10px_30px_-18px_rgba(74,59,53,0.25)] transition-all duration-[400ms] ease-soft ${service.hoverClass}`}
              >
                <div className="icon-wiggle flex h-14 w-14 items-center justify-center rounded-2xl bg-blush text-terracotta">
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-ink-soft">
                  {service.copy}
                </p>
                <a
                  href="#booking"
                  className="mt-6 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-terracotta"
                >
                  Explore
                  <ArrowIcon className="h-4 w-4 transition-transform duration-[350ms] ease-soft group-hover:translate-x-1" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
