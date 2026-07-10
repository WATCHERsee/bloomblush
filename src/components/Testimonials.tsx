import Reveal from "./Reveal";

const NOTES = [
  {
    quote:
      "Maren did my hair and my bouquets — I didn't have to think about coordinating a single thing. Everything just matched.",
    name: "Priya S.",
    meta: "Bride, June 2025",
    rotate: "-rotate-2",
  },
  {
    quote:
      "The studio feels like a friend's living room, not a salon. My colour has never looked this natural.",
    name: "Jordan M.",
    meta: "Monthly client",
    rotate: "rotate-1",
  },
  {
    quote:
      "I ordered a custom bouquet for our anniversary and it showed up looking like it was styled for a magazine. Wildly good.",
    name: "Ana R.",
    meta: "Bouquet order",
    rotate: "-rotate-1",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
            Kind Words
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-ink md:text-5xl">
            Notes from our clients
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {NOTES.map((note, i) => (
            <Reveal key={note.name} delay={i * 100}>
              <blockquote
                className={`h-full rounded-3xl bg-blush/60 p-8 shadow-[0_16px_36px_-20px_rgba(74,59,53,0.3)] ${note.rotate} transition-all duration-[400ms] ease-soft hover:rotate-0 hover:-translate-y-1 hover:shadow-[0_24px_44px_-16px_rgba(74,59,53,0.35)]`}
              >
                <p className="font-script text-2xl italic leading-snug text-ink">
                  “{note.quote}”
                </p>
                <cite className="mt-6 block font-sans text-sm not-italic font-semibold text-ink">
                  {note.name}
                  <span className="mt-0.5 block text-xs font-normal text-ink-soft">
                    {note.meta}
                  </span>
                </cite>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
