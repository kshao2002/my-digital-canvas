import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import headshotAsset from "@/assets/headshot.jpeg.asset.json";
import photo1 from "@/assets/photo-1.jpg";
import photo2 from "@/assets/photo-2.jpg";
import photo3 from "@/assets/photo-3.jpg";
import photo4 from "@/assets/photo-4.jpg";

const headshotUrl = headshotAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kevin Shao" },
      {
        name: "description",
        content:
          "Kevin Shao — strategy and AI. Capital One; formerly BCG, PwC, Stax, CareWallet. Photographer, traveler, reader.",
      },
      { property: "og:title", content: "Kevin Shao — Strategy & AI" },
      {
        property: "og:description",
        content:
          "Strategy and AI. Capital One; formerly BCG, PwC, Stax, CareWallet. Photographer, traveler, reader.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

// Pool of travel landscapes — cycle these into the interludes and strip.
// Swap/extend the array as more photos are added to src/assets/.
const photoPool = [photo1, photo2, photo3, photo4];

type Interlude = { place: string; camera: string };

const interludes: Interlude[] = [
  { place: "Lago di Braies, IT", camera: "Fujifilm X-T30 III" },
  { place: "Lisbon, PT", camera: "Fujifilm X-T30 III" },
  { place: "Dolomites, IT", camera: "Fujifilm X-T30 III" },
  { place: "Erg Chebbi, MA", camera: "Fujifilm X-T30 III" },
];

const stripPhotos: Interlude[] = [
  { place: "Porto, PT", camera: "Fujifilm X-T30 III" },
  { place: "Chefchaouen, MA", camera: "Fujifilm X-T30 III" },
  { place: "Taipei, TW", camera: "Fujifilm X-T30 III" },
  { place: "Tokyo, JP", camera: "Fujifilm X-T30 III" },
  { place: "Seoul, KR", camera: "Fujifilm X-T30 III" },
  { place: "Bangkok, TH", camera: "Fujifilm X-T30 III" },
];

// tagline: quick one-liner shown on the collapsed row (in your voice — fill in over time).
// more: lines revealed when the row is expanded. Rows with an empty `more` aren't clickable.
const places = [
  {
    period: "2002 — 2020",
    city: "Plano, TX",
    detail: "",
    tagline: "",
    more: [],
  },
  {
    period: "2020 — May 2025",
    city: "Boston, MA",
    detail: "Northeastern · BCG · Huntington Strategy Group · PwC · CareWallet · Stax",
    tagline: "",
    more: [
      "2020 — 2025 · Northeastern University",
      "Jan — Jul 2022 · Digital health knowledge intern — BCG",
      "2022 · Co-founded Huntington Strategy Group — pro bono strategy for local nonprofits",
      "Jan — Jun 2023 · Management consultant intern — PwC",
      "Sep 2023 — Jun 2024 · Director of growth strategy — CareWallet",
      "Jul — Dec 2024 · Associate intern — Stax",
    ],
  },
  {
    period: "May — Jul 2025",
    city: "Asia",
    detail: "Japan · South Korea · Indonesia · China · Thailand",
    tagline: "",
    more: [],
  },
  {
    period: "Aug 2025 —",
    city: "Arlington, VA",
    detail: "Capital One",
    tagline: "",
    more: [
      "Aug 2025 — · Business analyst, Mainstreet customer management strategy — Capital One",
    ],
  },
  {
    period: "Aug 2026 — ?",
    city: "Taipei",
    detail: "",
    tagline: "",
    more: [
      "The plan: build in public, and find the people thinking hardest about AI in Asia.",
    ],
  },
];

const projects = [
  {
    title: "This website",
    blurb:
      "A vibe-coded personal site — the real project is developing design taste through AI iteration. Every section is a small experiment: prompt, react, refine, ship.",
    stack: ["TanStack Start", "Tailwind", "Lovable"],
    href: "https://github.com/kevin-shao",
    hrefLabel: "GitHub",
  },
  {
    title: "Huntington Strategy Group",
    blurb:
      "[PLACEHOLDER — add a 1–2 sentence description of what HSG does, your role, and one or two outcomes worth mentioning.]",
    stack: ["Strategy", "Consulting"],
    href: "#",
    hrefLabel: "Link",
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
      <Interlude photo={photoPool[0]} caption={interludes[0]} />
      <Experience />
      <Interlude photo={photoPool[1]} caption={interludes[1]} />
      <Projects />
      <PhotoStrip />
      <Interests />
      <Interlude photo={photoPool[2]} caption={interludes[2]} />
      <Contact />
      <Interlude photo={photoPool[3]} caption={interludes[3]} />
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
          src={headshotUrl}
          alt="Portrait of Kevin Shao"
          className="h-24 w-24 rounded-full object-cover ring-1 ring-border sm:h-28 sm:w-28 lg:h-32 lg:w-32"
        />
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span aria-hidden className="mr-2 text-foreground">●</span>
            Kevin Shao — Strategy &amp; AI
          </p>

          <h1 className="mt-6 font-serif text-3xl font-normal leading-[1.15] tracking-tight text-foreground text-balance sm:text-4xl md:text-5xl lg:text-[3.4rem]">
            The fastest way to understand what's coming is to move toward it.
            So I'm taking my strategy training to Taiwan — to build at the
            frontier of AI.
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Currently a business analyst at Capital One. Previously BCG, PwC,
            Stax, and CareWallet. Off the clock: photographer, traveler, and
            somewhere in the middle of three books.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="#experience"
              className="group inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-mint"
            >
              Experience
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

/* ---------- Interlude (single wide photo) ---------- */

function Interlude({ photo, caption }: { photo: string; caption: Interlude }) {
  return (
    <section aria-hidden="false" className="mx-auto max-w-screen-xl px-6 py-10 md:px-12 md:py-16 lg:px-24">
      <figure className="relative overflow-hidden rounded-sm bg-card">
        <img
          src={photo}
          alt=""
          loading="lazy"
          className="block h-[42vh] max-h-[560px] min-h-[280px] w-full object-cover md:h-[52vh]"
        />
        <figcaption className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-foreground/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-background md:bottom-4 md:left-4 md:text-[11px]">
          {caption.place} — {caption.camera}
        </figcaption>
      </figure>
    </section>
  );
}

/* ---------- Where I've been ---------- */

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-screen-xl scroll-mt-20 px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <SectionHeader eyebrow="03 / Where I've been" title="A chronology of places." />
      <ol className="group/list mt-10 max-w-3xl">
        {places.map((place) => (
          <PlaceRow key={place.city} place={place} />
        ))}
      </ol>
    </section>
  );
}

function PlaceRow({ place }: { place: (typeof places)[number] }) {
  const [open, setOpen] = useState(false);
  const expandable = place.more.length > 0;
  const rowId = `place-${place.city.toLowerCase().replace(/[^a-z]+/g, "-")}`;

  const summary = (
    <>
      <header className="z-10 mb-1 mt-0.5 text-left font-mono text-xs uppercase tracking-wide text-muted-foreground sm:col-span-2">
        {place.period}
      </header>
      <div className="z-10 text-left sm:col-span-6">
        <h3 className="flex items-baseline justify-between gap-4 font-medium leading-snug text-foreground">
          {place.city}
          {expandable && (
            <span
              aria-hidden
              className={
                "shrink-0 font-mono text-sm text-muted-foreground transition-transform duration-300 " +
                (open ? "rotate-45" : "")
              }
            >
              +
            </span>
          )}
        </h3>
        {place.detail && (
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {place.detail}
          </p>
        )}
        {place.tagline && (
          <p className="mt-1.5 text-sm italic leading-relaxed text-moss">
            {place.tagline}
          </p>
        )}
      </div>
    </>
  );

  return (
    <li className="border-b border-border/60 last:border-b-0">
      {expandable ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={rowId}
          onClick={() => setOpen((v) => !v)}
          className="group relative grid w-full cursor-pointer py-6 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
        >
          <div className="absolute -inset-x-4 inset-y-1 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card/60" />
          {summary}
        </button>
      ) : (
        <div className="group relative grid py-6 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
          <div className="absolute -inset-x-4 inset-y-1 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card/60" />
          {summary}
        </div>
      )}
      {expandable && (
        <div
          id={rowId}
          className={
            "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none " +
            (open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")
          }
        >
          <div className="overflow-hidden">
            <ul className="grid pb-6 sm:grid-cols-8 sm:gap-8 md:gap-4">
              <li aria-hidden className="hidden sm:col-span-2 sm:block" />
              <li className="sm:col-span-6">
                <ul className="space-y-2 border-l border-border/60 pl-4">
                  {place.more.map((line) => (
                    <li
                      key={line}
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        </div>
      )}
    </li>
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
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {stripPhotos.map((cap, i) => (
          <figure
            key={cap.place + i}
            className="relative overflow-hidden rounded-sm bg-card"
          >
            <img
              src={photoPool[i % photoPool.length]}
              alt=""
              loading="lazy"
              className="block aspect-[4/5] w-full object-cover"
            />
            <figcaption className="pointer-events-none absolute bottom-2 left-2 rounded-sm bg-foreground/85 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-background md:text-[10px]">
              {cap.place} — {cap.camera}
            </figcaption>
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
