import Image from "next/image";
import Reveal from "./Reveal";

const ITEMS = [
  {
    src: "https://picsum.photos/seed/bb-g1/600/780",
    alt: "Bridal updo with baby's breath",
    caption: "Bridal updo, garden style",
    tall: true,
  },
  {
    src: "https://picsum.photos/seed/bb-g2/600/600",
    alt: "Soft glam makeup look",
    caption: "Soft glam, golden hour",
    tall: false,
  },
  {
    src: "https://picsum.photos/seed/bb-g3/600/460",
    alt: "Terracotta and sage centrepiece",
    caption: "Terracotta & sage centrepiece",
    tall: false,
  },
  {
    src: "https://picsum.photos/seed/bb-g4/600/780",
    alt: "Balayage colour transformation",
    caption: "Balayage transformation",
    tall: true,
  },
  {
    src: "https://picsum.photos/seed/bb-g5/600/600",
    alt: "Ceremony floral arch",
    caption: "Ceremony arch install",
    tall: false,
  },
  {
    src: "https://picsum.photos/seed/bb-g6/600/460",
    alt: "Editorial bridal portrait",
    caption: "Editorial bridal portrait",
    tall: false,
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
            Portfolio
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-ink md:text-5xl">
            A little mood board of our work
          </h2>
          <p className="mt-4 font-sans text-ink-soft">
            Real clients, real weddings, real flowers — no stock photos, no
            filters doing the heavy lifting.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
          {ITEMS.map((item, i) => (
            <Reveal
              key={item.src}
              delay={(i % 3) * 100}
              className={`group relative overflow-hidden rounded-3xl ${
                item.tall ? "row-span-2 aspect-[3/4]" : "aspect-square"
              }`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-3xl">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="scale-[1.06] object-cover opacity-0 transition-all duration-500 ease-soft [.is-visible_&]:opacity-100 [.is-visible_&]:scale-100 group-hover:scale-[1.08] group-hover:rotate-1"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-[350ms] ease-soft group-hover:opacity-100" />
                <p className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-2 font-sans text-sm font-medium text-cream opacity-0 transition-all duration-[350ms] ease-soft group-hover:translate-y-0 group-hover:opacity-100">
                  {item.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
