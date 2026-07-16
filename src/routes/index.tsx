import { createFileRoute } from "@tanstack/react-router";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import headshotAsset from "@/assets/headshot.jpeg.asset.json";
import photo1 from "@/assets/photo-1.jpg";
import photo2 from "@/assets/photo-2.jpg";
import photo3 from "@/assets/photo-3.jpg";
import photo4 from "@/assets/photo-4.jpg";

const resumeUrl = resumeAsset.url;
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
];

const experience = [
  {
    period: "Aug 2025 — Present",
    role: "Business Analyst, Mainstreet Customer Management Strategy",
    org: "Capital One",
    blurb:
      "Built Tableau dashboards tracking 6 months of performance across 360K accounts for a $100M customer valuation model test. Developed a customer-level min-max valuation formula for Quicksilver, Platinum, and VentureOne by analyzing 40M+ rows of statement data in SQL. Shipped a GitHub SQL script library — documented and QA'd with Gemini — now adopted by 20+ analysts across 5 teams.",
    tags: ["SQL", "Tableau", "GitHub", "Gemini"],
  },
  {
    period: "Jul 2024 — Dec 2024",
    role: "Associate Intern",
    org: "Stax",
    blurb:
      "Led primary research across 4 commercial due diligence projects — sourced 5K+ candidates and ran 80+ expert interviews. Provided sell-side diligence to a global investment bank on a $1.5B automation services sale, including a 400-response customer survey and whitespace analysis. Validated investment hypotheses on a $1.2B HVAC distributor for a PE fund.",
    tags: ["Due Diligence", "Market Sizing", "Survey Design"],
  },
  {
    period: "Sep 2023 — Jun 2024",
    role: "Director of Growth Strategy",
    org: "CareWallet",
    blurb:
      "Engineered the GTM and financial strategy for a HIPAA-compliant B2B SaaS startup. Engaged accelerators, pre-seed investors, and 1000+ potential end users to validate the business model and support MVP development. Ran discovery with 6 cyber insurance carriers to inform a build-vs-buy decision and the preliminary pricing model.",
    tags: ["GTM", "B2B SaaS", "HealthTech"],
  },
  {
    period: "Jan 2023 — Jun 2023",
    role: "Management Consultant Intern",
    org: "PricewaterhouseCoopers",
    blurb:
      "Supported a ~$600K IT system implementation sale for a university's EPM function through Tableau dashboarding. Managed data migration across 4 sub-teams and 30 stakeholders during the sign-to-close of a $15B+ PharmaCo carve-out. Synthesized 2K+ datapoints from process intelligence surveys for a $20B+ medical devices manufacturer.",
    tags: ["Tableau", "Carve-out", "EPM"],
  },
  {
    period: "Jan 2022 — Jul 2022",
    role: "Digital Health Knowledge Intern",
    org: "Boston Consulting Group",
    blurb:
      "Codified proprietary insights across client contexts, including a customer journey map for a digital clinic. Coordinated with 80+ research teams on urgent asks. Owned 5 content workstreams and led a GUI revamp that lifted target stakeholder engagement on the topic microsite by ~15%.",
    tags: ["Digital Health", "Research", "Excel"],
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

/* ---------- Experience ---------- */

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-screen-xl scroll-mt-20 px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <SectionHeader eyebrow="03 / Experience" title="Where I've spent time." />
      <ol className="group/list mt-10 max-w-3xl">
        {experience.map((job) => (
          <li key={job.role + job.org} className="mb-10">
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card/60 lg:group-hover:shadow-[inset_0_1px_0_0_oklch(0.86_0.022_110)]" />
              <header className="z-10 mb-2 mt-1 font-mono text-xs uppercase tracking-wide text-muted-foreground sm:col-span-2">
                {job.period}
              </header>
              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-foreground">
                  {job.role} <span className="text-muted-foreground">·</span>{" "}
                  <span className="text-foreground/80">{job.org}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {job.blurb}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {job.tags.map((t) => (
                    <li key={t}>
                      <span className="inline-flex items-center rounded-full bg-mint/10 px-3 py-1 font-mono text-xs text-mint">
                        {t}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <a
        href={resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-baseline gap-1 text-sm font-medium text-foreground hover:text-mint"
      >
        View full résumé <span aria-hidden>↗</span>
      </a>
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
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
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
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Résumé ↗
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
