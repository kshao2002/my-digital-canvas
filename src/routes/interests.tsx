import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/interests")({
  head: () => ({
    meta: [
      { title: "Interests — Kevin Shao" },
      { name: "description", content: "What I'm reading, thinking about, and drawn to." },
      { property: "og:title", content: "Interests — Kevin Shao" },
    ],
    links: [{ rel: "canonical", href: "/interests" }],
  }),
  component: InterestsPage,
});

const reading = [
  {
    title: "The Power of Now",
    author: "Eckhart Tolle",
    note: "A reminder to stay present and appreciate what's in front of you, rather than getting lost in what's next.",
  },
  {
    title: "The Squiggly Career",
    author: "Helen Tupper & Sarah Ellis",
    note: "Reframed how I think about career growth. Skills compound in ways that job titles don't.",
  },
  {
    title: "Greenlights",
    author: "Matthew McConaughey",
    note: "Shifted how I read situations. What looks like an obstacle often has a green light in it if you're looking for one.",
  },
];

const interests = [
  {
    title: "Travel",
    body: "I didn't travel much growing up, so the past two years hitting 13 countries have changed how I see the world. I picked up a Fujifilm XT30iii along the way, and it's given me a reason to slow down and actually look at the places I'm in.",
    image: null,
  },
  {
    title: "Sustainable Fashion",
    body: "I'm constantly buying and selling clothes, always hunting for designer pieces at a fraction of the price. The thrill is in the find.",
    image: null,
  },
  {
    title: "Poker",
    body: "Playing 2/5 and 5/10 has shaped how I think about decisions. I view major commitments like bets, always running the risk-reward calculation before putting chips on the table.",
    image: null,
  },
  {
    title: "Sports",
    body: "I'm a heartbroken Mavericks fan who's been getting deeper into football and soccer. What keeps me coming back is the monoculture of it, sports might be the last thing that brings everyone to the same conversation.",
    image: null,
  },
];

function InterestsPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-6 py-16 md:px-12 lg:px-24">
      {/* Page header */}
      <div className="mb-16">
        <h1 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Interests
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          What I'm reading, thinking about, and spending time on.
        </p>
      </div>

      <div className="space-y-20">
        {/* Currently reading */}
        <section>
          <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Reading
          </h2>
          <ol className="space-y-6">
            {reading.map((b, i) => (
              <li key={i} className="grid gap-1 border-b border-border/40 pb-6 last:border-0">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-medium text-foreground">{b.title}</span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground/60">{b.author}</span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{b.note}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Interests grid */}
        <section>
          <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Into
          </h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {interests.map((item) => (
              <li
                key={item.title}
                className="group relative overflow-hidden rounded-lg border border-border/60 bg-card/40 transition-colors hover:bg-card/70"
              >
                {/* Photo placeholder — swap src once photos are ready */}
                <div className="aspect-video w-full bg-muted/40" />
                <div className="p-5">
                  <h3 className="font-medium text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
