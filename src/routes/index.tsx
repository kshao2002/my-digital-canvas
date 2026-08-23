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
    title: "The Pathless Path",
    author: "Paul Millerd",
    note: "He left consulting and moved to Taiwan without a plan. Reading it feels like a preview.",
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
    <div id="top" className="bg-background text-foreground selection:bg-mint/20">
      <div className="mx-auto w-full max-w-5xl px-6 pb-24 pt-12 md:px-10 md:pt-20">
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
    </div>
  );
}

/* ---------- Shared rail primitives ---------- */

function Rail({ label }: { label: string }) {
  return (
    <div className="md:col-span-4">
      <div className="sticky top-24 w-fit border-b border-border pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
        {label}
      </div>
    </div>
  );
}

function Section({
  id,
  label,
  children,
}: {
  id?: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-24 grid-cols-1 gap-6 pb-28 md:grid-cols-10 md:gap-8 md:pb-40"
    >
      <Rail label={label} />
      <div className="md:col-span-6">{children}</div>
    </section>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <header className="grid grid-cols-1 gap-8 pb-28 md:grid-cols-10 md:pb-40">
      <div className="flex flex-col md:col-span-4">
        <div className="w-fit border-b border-border pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
          01 / Intro
        </div>
        <img
          src={heroPhoto}
          alt="Kevin Shao"
          className="mt-8 h-56 w-44 object-cover object-center grayscale transition-all duration-700 hover:grayscale-0 md:h-64 md:w-48"
        />
      </div>

      <div className="md:col-span-6">
        <h1 className="font-display text-5xl font-medium leading-[0.95] tracking-tight text-foreground text-balance md:text-7xl">
          I&apos;m moving to <span className="mark-underline">Taipei</span> to bet on
          myself.
          <span className="mt-3 block font-light text-foreground/85">
            No blueprint, no <span className="mark-underline">network</span>, no
            safety net.
          </span>
        </h1>

        <p className="mt-10 max-w-lg text-lg font-light leading-relaxed text-muted-foreground">
          Currently a business analyst at{" "}
          <span className="mark-accent">Capital One</span>. Previously BCG, PwC,
          Stax, and CareWallet. Off the clock: photographer, traveler, and
          somewhere in the middle of three books.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 font-mono text-[11px] uppercase tracking-[0.18em]">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 border-b border-foreground pb-1 transition-colors hover:border-mint hover:text-mint"
          >
            About
            <span aria-hidden className="transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
          <a
            href="mailto:kshao2002@gmail.com"
            className="group inline-flex items-center gap-2 border-b border-foreground pb-1 transition-colors hover:border-mint hover:text-mint"
          >
            Say hello
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------- About ---------- */

function About() {
  return (
    <Section id="about" label="02 / About">
      <p className="font-serif text-3xl leading-snug text-foreground md:text-4xl">
        I&apos;ve always loved <span className="mark-underline">listening</span>{" "}
        and learning from the world around me.
      </p>

      <div className="mt-8 h-px w-12 bg-border" />

      <div className="mt-8 space-y-6 text-lg font-light leading-relaxed text-foreground/80">
        <p>
          Most of that happens when I&apos;m away from my temporary living
          arrangement. Spend enough time in enough places and you start to
          notice there&apos;s no single definition of a normal life, just a lot
          of different ones, and everyone&apos;s fairly convinced theirs is the
          right one. <span className="mark-italic mark-accent">Sonder</span> is
          the word. That&apos;s made it hard for me to trust the idea that
          there&apos;s one well-marked path that&apos;s correct, including
          whichever one I happen to be on.
        </p>
        <p>
          The other thing travel has taught me about myself is that the more
          comfortable I get somewhere, the less I actually pay attention to it.
          I stay curious when there&apos;s some{" "}
          <span className="mark-pill">friction</span>. A new place, a new
          problem, a situation where there&apos;s no existing playbook. These
          kinds of environments energize me.
        </p>
        <p>
          That&apos;s a big part of why I&apos;m moving to Taipei: for{" "}
          <span className="mark-underline">reinvention</span>. Taipei is where
          I&apos;m going to get a real signal, to actually understand what
          people in a completely different society might need, before I try to
          build anything.
        </p>
      </div>
    </Section>
  );
}

/* ---------- Interlude (single wide photo) ---------- */

function Interlude({ item }: { item: Photo }) {
  return (
    <figure className="relative mb-28 overflow-hidden bg-card md:mb-40">
      <img
        src={item.src}
        alt=""
        loading="lazy"
        className="block h-[46vh] max-h-[620px] min-h-[300px] w-full object-cover md:h-[58vh]"
      />
      <PhotoCaption item={item} size="lg" />
    </figure>
  );
}

function PhotoCaption({ item, size }: { item: Photo; size: "sm" | "lg" }) {
  const text = item.camera ? `${item.place} — ${item.camera}` : item.place;
  const pos =
    size === "lg"
      ? "bottom-3 left-3 px-2.5 py-1 text-[9px] md:bottom-4 md:left-4 md:text-[10px]"
      : "bottom-2 left-2 px-2 py-0.5 text-[8px] md:text-[9px]";
  return (
    <figcaption
      className={
        "pointer-events-none absolute bg-foreground/80 font-mono uppercase tracking-[0.18em] text-background " +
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
    <Section id="experience" label="03 / Where I've been">
      <p className="font-serif text-3xl italic leading-snug text-foreground md:text-4xl">
        A chronology of places.
      </p>
      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
        tap a point for the full story
      </p>

      <ol className="relative mt-12">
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
                    ? "left-0 top-[6px] h-[11px] w-[11px] "
                    : "left-[2px] top-[8px] h-[7px] w-[7px] ") +
                  (isOpen ? "bg-mint" : major ? "bg-foreground/70" : "bg-border")
                }
              />
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {entry.date}
              </span>
              <span
                className={
                  "block transition-all " +
                  (major
                    ? "font-serif text-2xl leading-snug text-foreground group-hover:italic"
                    : "text-base font-light leading-relaxed text-foreground/70 group-hover:text-foreground")
                }
              >
                {entry.label}
              </span>
            </>
          );

          return (
            <li
              key={entry.date + entry.label}
              className="relative border-b border-border/70 pb-5 pl-9 pt-5 last:border-0"
            >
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
                    (isOpen ? "mt-3 grid-rows-[1fr]" : "grid-rows-[0fr]")
                  }
                >
                  <div className="overflow-hidden">
                    <p className="max-w-md text-base font-light leading-relaxed text-foreground/70">
                      {entry.note}
                    </p>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/* ---------- Projects ---------- */

function Projects() {
  return (
    <Section id="projects" label="04 / Projects">
      <p className="font-serif text-3xl italic leading-snug text-foreground md:text-4xl">
        Two things worth pointing at.
      </p>

      <ul className="mt-10 divide-y divide-border">
        {projects.map((p) => (
          <li key={p.title} className="py-10 first:pt-0 last:pb-0">
            <h3 className="font-serif text-3xl leading-tight text-foreground">
              {p.title}
            </h3>
            <p className="mt-4 max-w-lg text-lg font-light leading-relaxed text-foreground/75">
              {p.blurb}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
                >
                  {s}
                </li>
              ))}
            </ul>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-baseline gap-1.5 border-b border-foreground pb-1 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:border-mint hover:text-mint"
            >
              {p.hrefLabel} <span aria-hidden>↗</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- Photo strip ---------- */

function PhotoStrip() {
  return (
    <div className="mb-28 grid grid-cols-2 gap-2 md:mb-40 md:gap-3">
      {stripPhotos.map((item) => (
        <figure key={item.src} className="relative overflow-hidden bg-card">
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
  );
}

/* ---------- Interests ---------- */

function Interests() {
  return (
    <Section id="interests" label="05 / Interests">
      <p className="font-serif text-3xl italic leading-snug text-foreground md:text-4xl">
        Off the clock.
      </p>

      <div className="mt-10">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Currently reading
        </h3>
        <ol className="mt-6 divide-y divide-border">
          {reading.map((b) => (
            <li key={b.title} className="py-5 first:pt-0 last:pb-0">
              <div className="flex items-baseline justify-between gap-6">
                <span className="font-serif text-2xl text-foreground">
                  {b.title}
                </span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {b.author}
                </span>
              </div>
              <p className="mt-2 max-w-md text-base font-light leading-relaxed text-foreground/70">
                {b.note}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-14">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Into
        </h3>
        <ul className="mt-6 space-y-3 text-base font-light leading-relaxed text-foreground/75">
          {intoList.map((line) => (
            <li key={line} className="flex gap-4">
              <span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-border" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  return (
    <Section id="contact" label="06 / Contact">
      <p className="max-w-lg font-serif text-3xl leading-snug text-foreground md:text-4xl">
        If any of this <span className="mark-underline">resonates</span> —
        strategy, AI, a photo you&apos;d like to place —{" "}
        <span className="italic">the inbox is open.</span>
      </p>

      <a
        href="mailto:kshao2002@gmail.com"
        className="mt-10 block font-serif text-3xl italic underline decoration-1 underline-offset-8 transition-colors duration-500 hover:text-mint md:text-5xl"
      >
        kshao2002@gmail.com
      </a>

      <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 font-mono text-[11px] uppercase tracking-[0.18em]">
        <a
          href="https://www.linkedin.com/in/kevin-shao/"
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-foreground pb-1 transition-colors hover:border-mint hover:text-mint"
        >
          LinkedIn ↗
        </a>
        <a
          href="https://www.instagram.com/kevinshaoo/"
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-foreground pb-1 transition-colors hover:border-mint hover:text-mint"
        >
          Instagram ↗
        </a>
      </div>
    </Section>
  );
}

/* ---------- Footer ---------- */

function SiteFooter() {
  return (
    <footer className="grid grid-cols-1 gap-6 border-t border-border pt-10 md:grid-cols-10 md:gap-8">
      <div className="md:col-span-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
          Colophon
        </span>
      </div>
      <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground md:col-span-6">
        Built quietly in {new Date().getFullYear()} — set in Instrument Serif,
        Work Sans, and JetBrains Mono.
      </p>
    </footer>
  );
}
