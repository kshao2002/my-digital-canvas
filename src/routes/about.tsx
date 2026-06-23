import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Kevin Shao" },
      { name: "description", content: "A little about me — what I do, what I'm curious about, and how I got here." },
      { property: "og:title", content: "About — Kevin Shao" },
      { property: "og:description", content: "A little about me — what I do, what I'm curious about, and how I got here." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const timeline = [
  { year: "Now", title: "Building things I'm proud of", body: "Working on professional projects, photographing what I love, and writing here when I can." },
  { year: "2022", title: "A new chapter", body: "Moved cities, picked the camera back up, started making things at a quieter pace." },
  { year: "2018", title: "Years in industry", body: "Spent these years shipping product alongside thoughtful teams." },
  { year: "2014", title: "Beginnings", body: "First projects, first portfolio, the long apprenticeship of figuring it out." },
];

const interests = [
  "Film photography",
  "Slow software",
  "Letterpress & typography",
  "Trail running",
  "Espresso, badly pulled",
  "Used bookshops",
  "Mountain weekends",
  "Hand-written letters",
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <p className="mb-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">About</p>
      <h1 className="font-display text-balance text-5xl leading-[1.05] text-foreground md:text-6xl">
        A short story about a person who keeps making things.
      </h1>

      <div className="mt-14 grid gap-12 md:grid-cols-3">
        <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:col-span-2">
          <p>
            I'm <span className="text-foreground">Kevin Shao</span>, based somewhere with good
            light and decent coffee. My professional work sits at the intersection of
            craft and care — I like problems that reward patience.
          </p>
          <p>
            Outside of work, photography is how I pay attention. I carry a small camera
            almost everywhere and try to notice the ordinary things: a doorway, a shadow,
            the way someone holds a cup. The best frames usually come from staying still.
          </p>
          <p>
            This site is a slow place. There's no algorithm, no infinite scroll —
            just a small collection of work and a few things I love. Thank you for
            being here.
          </p>
        </div>

        <aside className="rounded-sm border border-border bg-secondary/40 p-6">
          <p className="font-display text-sm uppercase tracking-[0.18em] text-clay">Currently</p>
          <ul className="mt-4 space-y-3 text-sm text-foreground">
            <li><span className="text-muted-foreground">Reading —</span> a stack of short essays</li>
            <li><span className="text-muted-foreground">Listening —</span> something quiet</li>
            <li><span className="text-muted-foreground">Making —</span> a small print zine</li>
            <li><span className="text-muted-foreground">Drinking —</span> too much coffee</li>
          </ul>
        </aside>
      </div>

      {/* Timeline */}
      <section className="mt-24">
        <h2 className="font-display text-3xl text-foreground md:text-4xl">A rough timeline</h2>
        <ol className="mt-10 divide-y divide-border border-y border-border">
          {timeline.map((t) => (
            <li key={t.year} className="grid gap-3 py-6 md:grid-cols-12 md:gap-8">
              <div className="font-display text-xl text-clay md:col-span-2">{t.year}</div>
              <div className="md:col-span-10">
                <h3 className="font-display text-xl text-foreground">{t.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Interests */}
      <section className="mt-24">
        <h2 className="font-display text-3xl text-foreground md:text-4xl">
          Small obsessions
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          The everyday things that quietly shape how I work and see.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {interests.map((i) => (
            <li
              key={i}
              className="rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground"
            >
              {i}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
