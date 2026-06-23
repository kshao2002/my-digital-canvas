import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import resumeAsset from "@/assets/resume.pdf.asset.json";

const resumeUrl = resumeAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kevin Shao" },
      { name: "description", content: "Kevin Shao — personal site. Work, photography, and the things I'm thinking about." },
      { property: "og:title", content: "Kevin Shao" },
      { property: "og:description", content: "Kevin Shao — personal site. Work, photography, and the things I'm thinking about." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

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
    title: "Project one",
    blurb: "One sentence on what it is and why it mattered.",
    stack: ["Stack", "Stack", "Stack"],
    href: "#",
  },
  {
    title: "Project two",
    blurb: "Replace with a real project — link the case study or the live site.",
    stack: ["Stack", "Stack"],
    href: "#",
  },
  {
    title: "Project three",
    blurb: "A photography series, a side project, anything you'd want a stranger to see first.",
    stack: ["Stack", "Stack", "Stack"],
    href: "#",
  },
];

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/kevin-shao" },
  { label: "Résumé", href: resumeUrl },
  { label: "Email", href: "mailto:kshao2002@gmail.com" },
];

function Home() {
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-mint/30">
      {/* Ambient cursor glow */}
      <CursorGlow />

      <div className="mx-auto max-w-screen-xl px-6 md:px-12 lg:px-24 py-12 md:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* Sticky left */}
          <header className="lg:sticky lg:top-[57px] lg:flex lg:max-h-[calc(100vh-57px)] lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                Kevin Shao
              </h1>
              <h2 className="mt-3 text-lg font-light tracking-tight text-foreground/90 sm:text-xl">
                Building thoughtful things on the internet.
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                A short tagline about what you do, who you work with, and the
                kind of work you're drawn to. Edit anytime.
              </p>

              <nav className="nav hidden lg:block" aria-label="In-page jump links">
                <ul className="mt-16 w-max">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="group flex items-center py-3"
                      >
                        <span
                          className={
                            "mr-4 h-px transition-all motion-reduce:transition-none " +
                            (active === s.id
                              ? "w-16 bg-foreground"
                              : "w-8 bg-muted-foreground/50 group-hover:w-16 group-hover:bg-foreground")
                          }
                        />
                        <span
                          className={
                            "text-xs font-medium uppercase tracking-[0.18em] transition-colors " +
                            (active === s.id
                              ? "text-foreground"
                              : "text-muted-foreground group-hover:text-foreground")
                          }
                        >
                          {s.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <ul className="mt-12 flex items-center gap-5 text-sm text-muted-foreground">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </header>

          {/* Scrolling right */}
          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            {/* About */}
            <section
              id="about"
              aria-label="About me"
              className="mb-24 scroll-mt-16 md:mb-28 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeader title="About" />
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  I'm a <span className="text-foreground">[your role]</span> based
                  in <span className="text-foreground">[city]</span>. I care about
                  the small details — the spacing, the timing, the words on the
                  button. The web at its best feels like someone left a light on.
                </p>
                <p>
                  These days I spend my time on{" "}
                  <span className="text-foreground">[what you're working on]</span>
                  , and outside of that I shoot a lot of film, read more than I
                  finish, and walk too much.
                </p>
                <p>
                  This site is a quiet place to keep notes, work, and a few
                  pictures. Replace this paragraph with your own — make it sound
                  like you on a good day.
                </p>
              </div>
            </section>

            {/* Experience */}
            <section
              id="experience"
              aria-label="Where I've worked"
              className="mb-24 scroll-mt-16 md:mb-28 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeader title="Experience" />
              <ol className="group/list">
                {experience.map((job) => (
                  <li key={job.role + job.org} className="mb-10">
                    <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card/60 lg:group-hover:shadow-[inset_0_1px_0_0_oklch(0.36_0.04_145)]" />
                      <header className="z-10 mb-2 mt-1 text-xs font-mono uppercase tracking-wide text-muted-foreground sm:col-span-2">
                        {job.period}
                      </header>
                      <div className="z-10 sm:col-span-6">
                        <h3 className="font-medium leading-snug text-foreground">
                          <span>
                            {job.role}{" "}
                            <span className="text-muted-foreground">·</span>{" "}
                            <span className="text-foreground/80">{job.org}</span>
                          </span>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {job.blurb}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {job.tags.map((t) => (
                            <li key={t}>
                              <span className="inline-flex items-center rounded-full bg-mint/10 px-3 py-1 text-xs font-mono text-mint">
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

            {/* Projects */}
            <section
              id="projects"
              aria-label="Selected projects"
              className="mb-24 scroll-mt-16 md:mb-28 lg:mb-36 lg:scroll-mt-24"
            >
              <SectionHeader title="Projects" />
              <ul className="group/list">
                {projects.map((p) => (
                  <li key={p.title} className="mb-10">
                    <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card/60" />
                      <div className="z-10 sm:order-2 sm:col-span-6">
                        <h3>
                          <a
                            href={p.href}
                            className="inline-flex items-baseline font-medium leading-tight text-foreground hover:text-mint focus-visible:text-mint"
                          >
                            <span>
                              {p.title}{" "}
                              <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">
                                ↗
                              </span>
                            </span>
                          </a>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {p.blurb}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {p.stack.map((s) => (
                            <li key={s}>
                              <span className="inline-flex items-center rounded-full bg-mint/10 px-3 py-1 text-xs font-mono text-mint">
                                {s}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="z-10 sm:order-1 sm:col-span-2 sm:translate-y-1">
                        <div className="aspect-video rounded border border-border bg-card/60" />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Contact */}
            <section
              id="contact"
              aria-label="Get in touch"
              className="mb-16 scroll-mt-16 lg:scroll-mt-24"
            >
              <SectionHeader title="Contact" />
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                The inbox is open. Best for slow conversations, project
                enquiries, and the occasional kind note.
              </p>
              <a
                href="mailto:kshao2002@gmail.com"
                className="mt-6 inline-flex items-center gap-2 border-b border-mint/40 pb-1 text-base font-medium text-foreground hover:border-mint hover:text-mint"
              >
                kshao2002@gmail.com <span aria-hidden>→</span>
              </a>

              <footer className="mt-24 text-xs text-muted-foreground">
                <p>
                  Built quietly in {new Date().getFullYear()}. Set in Inter Tight
                  and JetBrains Mono.
                </p>
              </footer>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <>
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/85 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-foreground">
          {title}
        </h2>
      </div>
      <h2 className="sr-only lg:not-sr-only lg:mb-6 lg:text-sm lg:font-medium lg:uppercase lg:tracking-[0.2em] lg:text-foreground">
        {title}
      </h2>
    </>
  );
}

function CursorGlow() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!pos) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 transition duration-300"
      style={{
        background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, oklch(0.82 0.14 140 / 0.06), transparent 40%)`,
      }}
    />
  );
}
