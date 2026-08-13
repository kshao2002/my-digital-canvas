import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import p01 from "@/assets/photos/p01.jpg";
import p02 from "@/assets/photos/p02.jpg";
import p03 from "@/assets/photos/p03.jpg";
import p04 from "@/assets/photos/p04.jpg";
import p05 from "@/assets/photos/p05.jpg";
import p06 from "@/assets/photos/p06.jpg";
import p07 from "@/assets/photos/p07.jpg";
import p08 from "@/assets/photos/p08.jpg";
import p09 from "@/assets/photos/p09.jpg";
import p11 from "@/assets/photos/p11.jpg";
import p12 from "@/assets/photos/p12.jpg";
import p13 from "@/assets/photos/p13.jpg";
import profpic2 from "@/assets/photos/profpic2.jpg";

// Hero portrait.
const heroPhoto = profpic2;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kevin Shao" },
      {
        name: "description",
        content:
          "Kevin Shao — strategist turned builder, moving to Taipei. Capital One; formerly BCG, PwC, Stax, CareWallet. Photographer, traveler, reader.",
      },
      { property: "og:title", content: "Kevin Shao — Building in Taipei" },
      {
        property: "og:description",
        content:
          "Strategist turned builder, moving to Taipei. Capital One; formerly BCG, PwC, Stax, CareWallet. Photographer, traveler, reader.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

// Travel photos with location + camera captions.
// Four interludes woven between sections; the rest fill the 3×3 strip.
type Photo = { src: string; place: string; camera?: string };

const interludePhotos: Photo[] = [
  { src: p01, place: "Hvalfjarðarsveit, Iceland", camera: "Fujifilm X-T30 II" },
  { src: p09, place: "Kyoto, Japan", camera: "iPhone" },
  { src: p13, place: "San Juan, PR", camera: "Fujifilm X-T30 III" },
  { src: p02, place: "Jökulsárlón, Iceland", camera: "Fujifilm X-T30 II" },
];

const stripPhotos: Photo[] = [
  { src: p04, place: "Kyoto, Japan", camera: "Canon G7X" },
  { src: p03, place: "Boston, MA", camera: "Canon G7X" },
  { src: p05, place: "Copenhagen, Denmark", camera: "Fujifilm X-T30 III" },
  { src: p06, place: "Copenhagen, Denmark", camera: "Fujifilm X-T30 III" },
  { src: p07, place: "Copenhagen, Denmark", camera: "Fujifilm X-T30 III" },
  { src: p08, place: "Amsterdam, Netherlands", camera: "Fujifilm X-T30 III" },
  { src: p11, place: "Singapore", camera: "Canon G7X" },
  { src: p12, place: "San Juan, PR", camera: "Fujifilm X-T30 III" },
];

// Vertical timeline. tier "major" = a place (bigger dot); "minor" = something that
// happened there (smaller dot). label = collapsed line; note = revealed on tap.
// Short labels are first-pass placeholders — edit freely; flip a tier with one word.
type TimelineEntry = {
  date: string;
  tier: "major" | "minor";
  label: string;
  note: string;
};

const timeline: TimelineEntry[] = [
  { date: "jul 2002 — aug 2020", tier: "major", label: "Plano, TX", note: "grew up in Plano, TX" },
  { date: "aug 2020", tier: "major", label: "Boston, MA", note: "left Texas for Northeastern University — Boston, MA. escaped the bubble" },
  { date: "jul — aug 2021", tier: "major", label: "New York, NY", note: "New York, NY. internship at Montefiore Hospital in the Bronx" },
  { date: "sep 2021", tier: "minor", label: "barista job", note: "started a barista job at Caffe Bene, quit in a month" },
  { date: "jan 2022", tier: "minor", label: "BCG co-op", note: "first co-op at BCG on the digital health knowledge team" },
  { date: "jul 2022", tier: "major", label: "London", note: "London School of Economics summer session" },
  { date: "oct 2022", tier: "minor", label: "started HSG", note: "got the idea to start Huntington Strategy Group" },
  { date: "jan 2023", tier: "minor", label: "PwC co-op", note: "consulting co-op at PwC" },
  { date: "sep 2023", tier: "minor", label: "CareWallet", note: "joined CareWallet, a healthtech startup, to lead growth. competed in a few startup competitions" },
  { date: "jul 2024", tier: "minor", label: "Stax co-op", note: "started 3rd co-op at Stax, still shooting for consulting" },
  { date: "jan 2025", tier: "major", label: "Europe, solo", note: "solo traveled for the first time — London, Paris, Madrid, Barcelona, Seville" },
  { date: "may 2025", tier: "minor", label: "graduated", note: "graduated. left Boston" },
  { date: "may — jul 2025", tier: "major", label: "Asia", note: "Japan, Singapore, Thailand, China, South Korea, Indonesia. never anywhere more than 2 weeks at a time" },
  { date: "aug 2025", tier: "major", label: "Arlington, VA", note: "moved to Arlington, VA to start corporate job at Capital One" },
  { date: "nov 2025", tier: "major", label: "Iceland", note: "traveled to Iceland with 2 friends. unlocked new terrains" },
  { date: "feb 2026", tier: "major", label: "Puerto Rico", note: "Puerto Rico. vacation instead of travel for once" },
  { date: "may 2026", tier: "major", label: "Berlin · Copenhagen · Amsterdam", note: "Berlin, Copenhagen, Amsterdam. realized there were infinite paths I could take, and I needn't succumb to path dependence" },
  { date: "jul 2026", tier: "minor", label: "put in my 2 weeks", note: "put in my 2 weeks" },
  { date: "aug 2026", tier: "major", label: "Taipei", note: "starting from zero, on purpose — getting close to the people building AI, and figuring out what to build myself" },
];

const projects = [
  {
    title: "This website",
    blurb:
      "Built with Lovable and Claude Code. Most of the work was reacting to drafts and rewriting them until they actually sounded like me, not generic AI output.",
    stack: ["TanStack Start", "Tailwind", "Lovable"],
    href: "https://github.com/kshao2002/my-digital-canvas",
    hrefLabel: "GitHub",
  },
  {
    title: "Huntington Strategy Group",
    blurb:
      "My brainchild. Founded Northeastern's first social impact strategy consulting group alongside 4 peers. Scaled the team from 2 projects and 12 consultants every semester to 4 projects and 40 consultants.",
    stack: ["Operator", "Consulting", "Business Development", "Leadership"],
    href: "/hsg-annual-report-2024-2025.pdf",
    hrefLabel: "Annual Report",
  },
];

const reading = [
  {
    title: "The Power of Now",
    author: "Eckhart Tolle",
    note: "A reminder to stay present rather than getting lost in what's next.",
  },
  {
    title: "The Squiggly Career",
    author: "Helen Tupper & Sarah Ellis",
    note: "Reframed how I think about career growth. Skills compound in ways titles don't.",
  },
  {
    title: "Greenlights",
    author: "Matthew McConaughey",
    note: "What looks like an obstacle usually has a green light in it if you're looking for one.",
  },
];

const intoList = [
  "Travel — 13 countries in the past two years",
  "Photography — Fujifilm X-T30 III, mostly slow walks",
  "Sustainable fashion — designer resale as a hobby-sport",
  "Poker — 2/5 and 5/10, treating decisions like bets",
  "Sports — heartbroken Mavs fan; deep into football and soccer",
];

function Home() {
  return (
    <div id="top" className="bg-background text-foreground selection:bg-mint/30">
      <Hero />
      <Interlude item={interludePhotos[0]} />
      <About />
      <Interlude item={interludePhotos[1]} />
      <Experience />
      <Interlude item={interludePhotos[2]} />
      <Projects />
      <PhotoStrip />
      <Interests />
      <Contact />
      <Interlude item={interludePhotos[3]} />
      <SiteFooter />
    </div>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="mx-auto max-w-screen-xl px-6 pb-16 pt-16 md:px-12 md:pb-24 md:pt-24 lg:px-24">
      <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
        <img
          src={heroPhoto}
          alt="Kevin Shao"
          className="h-52 w-40 rounded-2xl object-cover object-center ring-1 ring-border sm:h-60 sm:w-44 lg:h-72 lg:w-56"
        />
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span aria-hidden className="mr-2 text-foreground">●</span>
            Kevin Shao — Building in Taipei
          </p>

          <h1 className="mt-6 font-serif text-3xl font-normal leading-[1.15] tracking-tight text-foreground text-balance sm:text-4xl md:text-5xl lg:text-[3.4rem]">
            I'm moving to Taipei to bet on myself. No blueprint, no network,
            no safety net.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Currently a business analyst at Capital One. Previously BCG, PwC,
            Stax, and CareWallet. Off the clock: photographer, traveler, and
            somewhere in the middle of three books.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="#about"
              className="group inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-mint"
            >
              About
              <span aria-hidden className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <a
              href="mailto:kshao2002@gmail.com"
              className="group inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-mint"
            >
              Say hello
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */

function About() {
  return (
    <section id="about" className="mx-auto max-w-screen-xl scroll-mt-20 px-6 pb-8 pt-4 md:px-12 md:pb-12 md:pt-8 lg:px-24">
      <SectionHeader eyebrow="02 / About" title="The longer version." />
      <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          I've always loved listening and learning from the world around me.
        </p>
        <p>
          Most of that happens when I'm away from my temporary living
          arrangement. Spend enough time in enough places and you start to
          notice there's no single definition of a normal life, just a lot of
          different ones, and everyone's fairly convinced theirs is the right
          one. <span className="italic">Sonder</span> is the word. That's made
          it hard for me to trust the idea that there's one well-marked path
          that's correct, including whichever one I happen to be on.
        </p>
        <p>
          The other thing travel has taught me about myself is that the more
          comfortable I get somewhere, the less I actually pay attention to it.
          I stay curious when there's some friction. A new place, a new
          problem, a situation where there's no existing playbook. These kinds
          of environments energize me.
        </p>
        <p>
          That's a big part of why I'm moving to Taipei: for reinvention. Taipei
          is where I'm going to get a real signal, to actually understand what
          people in a completely different society might need, before I try to
          build anything.
        </p>
      </div>
    </section>
  );
}

/* ---------- Interlude (single wide photo) ---------- */

function Interlude({ item }: { item: Photo }) {
  return (
    <section aria-hidden="false" className="mx-auto max-w-screen-xl px-6 py-10 md:px-12 md:py-16 lg:px-24">
      <figure className="relative overflow-hidden rounded-sm bg-card">
        <img
          src={item.src}
          alt=""
          loading="lazy"
          className="block h-[50vh] max-h-[672px] min-h-[336px] w-full object-cover md:h-[62vh]"
        />
        <PhotoCaption item={item} size="lg" />
      </figure>
    </section>
  );
}

function PhotoCaption({ item, size }: { item: Photo; size: "sm" | "lg" }) {
  const text = item.camera ? `${item.place} — ${item.camera}` : item.place;
  const pos =
    size === "lg"
      ? "bottom-3 left-3 px-2.5 py-1 text-[10px] md:bottom-4 md:left-4 md:text-[11px]"
      : "bottom-2 left-2 px-2 py-0.5 text-[9px] md:text-[10px]";
  return (
    <figcaption
      className={
        "pointer-events-none absolute rounded-sm bg-foreground/85 font-mono uppercase tracking-[0.14em] text-background " +
        pos
      }
    >
      {text}
    </figcaption>
  );
}

/* ---------- Where I've been ---------- */

function Experience() {
  const [open, setOpen] = useState<number[]>([]);
  const toggle = (i: number) =>
    setOpen((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
    );

  return (
    <section id="experience" className="mx-auto max-w-screen-xl scroll-mt-20 px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <SectionHeader eyebrow="03 / Where I've been" title="A chronology of places." />
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground/70">
        tap a point for the full story
      </p>

      <ol className="relative mt-10 max-w-2xl">
        <span
          aria-hidden
          className="absolute left-[5px] top-3 bottom-3 w-px bg-border"
        />
        {timeline.map((entry, i) => {
          const major = entry.tier === "major";
          const isOpen = open.includes(i);
          const hasDetail = entry.note !== entry.label;

          const row = (
            <>
              <span
                aria-hidden
                className={
                  "absolute rounded-full ring-4 ring-background transition-all duration-200 " +
                  (major
                    ? "left-0 top-[5px] h-[11px] w-[11px] "
                    : "left-[2px] top-[7px] h-[7px] w-[7px] ") +
                  (isOpen ? "bg-foreground" : major ? "bg-moss" : "bg-border")
                }
              />
              <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                {entry.date}
              </span>
              <span
                className={
                  "block text-sm leading-6 transition-colors " +
                  (major ? "font-medium text-foreground" : "text-muted-foreground")
                }
              >
                {entry.label}
              </span>
            </>
          );

          return (
            <li key={entry.date + entry.label} className="relative pb-5 pl-8 last:pb-0">
              {hasDetail ? (
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="group block w-full text-left"
                >
                  {row}
                </button>
              ) : (
                <div>{row}</div>
              )}

              {hasDetail && (
                <div
                  className={
                    "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none " +
                    (isOpen ? "mt-2 grid-rows-[1fr]" : "grid-rows-[0fr]")
                  }
                >
                  <div className="overflow-hidden">
                    <p className="border-l border-border/60 pl-4 text-sm leading-relaxed text-muted-foreground">
                      {entry.note}
                    </p>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------- Projects ---------- */

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-screen-xl scroll-mt-20 px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <SectionHeader eyebrow="04 / Projects" title="Two things worth pointing at." />
      <ul className="mt-10 grid max-w-4xl gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <li
            key={p.title}
            className="rounded-md border border-border/60 bg-card/40 p-6 transition-colors hover:bg-card/70"
          >
            <h3 className="font-medium text-foreground">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s}>
                  <span className="inline-flex items-center rounded-full bg-mint/10 px-2.5 py-0.5 font-mono text-[11px] text-mint">
                    {s}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-baseline gap-1 text-sm font-medium text-foreground hover:text-mint"
            >
              {p.hrefLabel} <span aria-hidden>↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Photo strip (denser, 3–4 smaller images) ---------- */

function PhotoStrip() {
  return (
    <section className="mx-auto max-w-screen-xl px-6 py-10 md:px-12 md:py-14 lg:px-24">
      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {stripPhotos.map((item) => (
          <figure key={item.src} className="relative overflow-hidden rounded-sm bg-card">
            <img
              src={item.src}
              alt=""
              loading="lazy"
              className="block aspect-square w-full object-cover"
            />
            <PhotoCaption item={item} size="sm" />
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Interests (compressed) ---------- */

function Interests() {
  return (
    <section id="interests" className="mx-auto max-w-screen-xl scroll-mt-20 px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <SectionHeader eyebrow="05 / Interests" title="Off the clock." />

      <div className="mt-10 grid max-w-4xl gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Currently reading
          </h3>
          <ol className="mt-5 space-y-5">
            {reading.map((b) => (
              <li key={b.title} className="border-b border-border/40 pb-4 last:border-0">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-medium text-foreground">{b.title}</span>
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground/70">
                    {b.author}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {b.note}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Into
          </h3>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
            {intoList.map((line) => (
              <li key={line} className="flex gap-3">
                <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-border" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-screen-xl scroll-mt-20 px-6 py-20 md:px-12 md:py-28 lg:px-24">
      <SectionHeader eyebrow="06 / Contact" title="Let's talk." />
      <p className="mt-8 max-w-3xl font-serif text-2xl font-normal leading-snug tracking-tight text-foreground text-balance sm:text-3xl md:text-[2.25rem]">
        If any of this resonates — strategy, AI, a photo you'd like to place —
        the inbox is open.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
        <a
          href="mailto:kshao2002@gmail.com"
          className="group inline-flex items-baseline gap-1.5 border-b border-mint/40 pb-0.5 text-base font-medium text-foreground transition-colors hover:border-mint hover:text-mint"
        >
          kshao2002@gmail.com <span aria-hidden>→</span>
        </a>
        <a
          href="https://www.linkedin.com/in/kevin-shao/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          LinkedIn ↗
        </a>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function SiteFooter() {
  return (
    <footer className="mx-auto max-w-screen-xl px-6 pb-16 pt-6 text-xs text-muted-foreground md:px-12 lg:px-24">
      <p>
        Built quietly in {new Date().getFullYear()}. Set in Inter Tight,
        Fraunces, and JetBrains Mono.
      </p>
    </footer>
  );
}

/* ---------- Section header ---------- */

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-3xl font-normal leading-tight tracking-tight text-foreground text-balance sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
