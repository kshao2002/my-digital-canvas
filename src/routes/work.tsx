import { createFileRoute } from "@tanstack/react-router";
import photo1 from "@/assets/photo-1.jpg";
import photo2 from "@/assets/photo-2.jpg";
import photo3 from "@/assets/photo-3.jpg";
import photo4 from "@/assets/photo-4.jpg";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Kevin Shao" },
      { name: "description", content: "Selected professional projects and an ongoing photography journal." },
      { property: "og:title", content: "Work — Kevin Shao" },
      { property: "og:description", content: "Selected professional projects and an ongoing photography journal." },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
  component: WorkPage,
});

const projects = [
  {
    year: "2025",
    title: "Field Notes — a quiet writing app",
    role: "Design & build",
    summary: "A small, distraction-free editor designed for daily notes. Plain text, soft typography, no clouds.",
  },
  {
    year: "2024",
    title: "Atelier — boutique studio website",
    role: "Art direction · Web",
    summary: "Identity and site for an independent ceramics studio, built around handmade textures and slow scroll.",
  },
  {
    year: "2023",
    title: "Loam — community garden platform",
    role: "Product design",
    summary: "Helping neighbourhood gardens organise plots, plant calendars and harvest swaps without losing the human bit.",
  },
  {
    year: "2022",
    title: "Margins — independent reading app",
    role: "Design lead",
    summary: "Tools for marking up books and revisiting your own thinking. Built with a tiny team over eighteen months.",
  },
];

const photos = [
  { src: photo1, caption: "Lake, before sunrise", place: "Lago di Braies, IT" },
  { src: photo2, caption: "Alley, golden hour", place: "Lisbon, PT" },
  { src: photo3, caption: "Steam, a quiet morning", place: "At home" },
  { src: photo4, caption: "First footprints", place: "Erg Chebbi, MA" },
];

function WorkPage() {
  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="mb-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">Work</p>
        <h1 className="font-display text-balance text-5xl leading-[1.05] text-foreground md:text-6xl">
          Projects and pictures —
          <br />the long form of paying attention.
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-muted-foreground">
          Two things sit side by side here: the professional work I've helped
          shape, and the photographs I've kept along the way.
        </p>
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between border-b border-border pb-4">
          <h2 className="font-display text-2xl text-foreground">Selected projects</h2>
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">2022 — 2025</span>
        </div>
        <ol className="divide-y divide-border">
          {projects.map((p) => (
            <li
              key={p.title}
              className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="font-display text-xl text-clay md:col-span-2">{p.year}</div>
              <div className="md:col-span-7">
                <h3 className="font-display text-2xl text-foreground transition-colors group-hover:text-clay md:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {p.summary}
                </p>
              </div>
              <div className="text-sm text-muted-foreground md:col-span-3 md:text-right">
                {p.role}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Photography */}
      <section className="mx-auto mt-32 max-w-6xl px-6">
        <div className="flex items-end justify-between border-b border-border pb-4">
          <h2 className="font-display text-2xl text-foreground">Photography</h2>
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">An ongoing journal</span>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {photos.map((p, i) => (
            <figure
              key={p.caption}
              className={i % 3 === 0 ? "md:col-span-2" : ""}
            >
              <div className="overflow-hidden rounded-sm bg-secondary">
                <img
                  src={p.src}
                  alt={p.caption}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className={
                    "w-full object-cover transition-transform duration-700 hover:scale-[1.02] " +
                    (i % 3 === 0 ? "aspect-[16/9]" : "aspect-[4/5]")
                  }
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between text-sm">
                <span className="font-display italic text-foreground">{p.caption}</span>
                <span className="text-muted-foreground">{p.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
