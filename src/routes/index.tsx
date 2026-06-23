import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kevin Shao — Personal Website" },
      { name: "description", content: "Designer, photographer, and curious human. A small home on the internet for my work and the things I love." },
      { property: "og:title", content: "Kevin Shao — Personal Website" },
      { property: "og:description", content: "Designer, photographer, and curious human. A small home on the internet for my work and the things I love." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-16 pb-24 md:grid-cols-12 md:pt-24 md:pb-32">
        <div className="md:col-span-7 md:pt-10">
          <p className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="h-px w-8 bg-clay" />
            A personal site
          </p>
          <h1 className="font-display text-balance text-5xl leading-[1.05] text-foreground md:text-7xl">
            Hello, I'm <em className="text-clay">Kevin Shao</em>.
            <br />A maker of small,
            <br />careful things.
          </h1>
          <p className="mt-8 max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            I work on professional projects by day, chase light with a camera
            on weekends, and write down what catches my eye in between.
            Welcome — make yourself at home.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4 text-sm">
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 font-medium text-background transition-colors hover:bg-clay"
            >
              See my work
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-medium text-foreground transition-colors hover:bg-secondary"
            >
              About me
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 -rotate-1 rounded-sm bg-accent/40" aria-hidden />
            <img
              src={heroImg}
              alt="A sunlit desk with an open notebook, a mug and dried wildflowers"
              width={1024}
              height={1024}
              className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-[0_30px_60px_-20px_oklch(0.3_0.05_60/0.25)]"
            />
            <p className="mt-4 text-right font-display text-xs italic text-muted-foreground">
              morning light, no. 014
            </p>
          </div>
        </div>
      </section>

      {/* Three-up: what lives here */}
      <section className="border-y border-border/60 bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-3">
          {[
            {
              num: "01",
              kicker: "Work",
              title: "Projects I've shaped",
              body: "Selected professional work — the things I helped build, design or untangle.",
              to: "/work" as const,
            },
            {
              num: "02",
              kicker: "Photography",
              title: "Frames I've kept",
              body: "An ongoing diary of light and quiet places. Mostly film, occasionally digital.",
              to: "/work" as const,
            },
            {
              num: "03",
              kicker: "Interests",
              title: "Small obsessions",
              body: "Books, coffee, long walks, slow software. The everyday things I keep returning to.",
              to: "/about" as const,
            },
          ].map((c) => (
            <Link
              key={c.num}
              to={c.to}
              className="group flex flex-col gap-6 bg-background p-8 transition-colors hover:bg-secondary/60 md:p-10"
            >
              <div className="flex items-baseline justify-between text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span>{c.kicker}</span>
                <span className="font-display text-2xl not-italic text-clay">{c.num}</span>
              </div>
              <h3 className="font-display text-2xl text-foreground md:text-3xl">{c.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              <span className="mt-auto inline-flex items-center gap-2 text-sm text-foreground">
                Wander in
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Quote / interlude */}
      <section className="mx-auto max-w-3xl px-6 py-28 text-center md:py-36">
        <p className="font-display text-balance text-3xl italic leading-snug text-foreground md:text-4xl">
          "The days are long, but the years are short. I'd rather make
          a few things slowly than many things in a hurry."
        </p>
      </section>
    </div>
  );
}
