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
  { title: "Book title", author: "Author Name", note: "One sentence on why it stuck." },
  { title: "Book title", author: "Author Name", note: "One sentence on why it stuck." },
  { title: "Book title", author: "Author Name", note: "One sentence on why it stuck." },
];

const thinking = [
  {
    topic: "Local-first software",
    body: "The idea that your data should live on your device first, and sync to the cloud second. Makes software feel owned rather than rented.",
  },
  {
    topic: "Attention as a resource",
    body: "How the tools we use shape what we notice. I keep coming back to the question of what a calm piece of software actually looks like.",
  },
  {
    topic: "The aesthetics of constraint",
    body: "Why limitations — in film photography, in plain text, in small budgets — often produce better work than unlimited resources.",
  },
];

const tags = [
  "Film photography",
  "Trail running",
  "Espresso",
  "Used bookshops",
  "Mountain weekends",
  "Hand-written letters",
  "Long walks",
  "Quiet software",
  "Essays",
  "Typography",
];

function InterestsPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-6 py-16 md:px-12 lg:px-24">
      <div className="lg:flex lg:justify-between lg:gap-4">
        {/* Left — sticky header */}
        <div className="lg:sticky lg:top-[57px] lg:max-h-[calc(100vh-57px)] lg:w-1/3 lg:py-16">
          <h1 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            Interests
          </h1>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            What I'm reading, thinking about, and quietly obsessed with.
          </p>

          {/* Tags */}
          <ul className="mt-10 flex flex-wrap gap-2">
            {tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs text-muted-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — scrolling content */}
        <main className="mt-12 space-y-20 lg:mt-0 lg:w-1/2 lg:py-16">
          {/* Currently reading */}
          <section>
            <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Reading
            </h2>
            <ol className="space-y-6">
              {reading.map((b, i) => (
                <li key={i} className="group grid gap-1 border-b border-border/40 pb-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-medium text-foreground">{b.title}</span>
                    <span className="font-mono text-xs text-muted-foreground/60">{b.author}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{b.note}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Thinking about */}
          <section>
            <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Thinking about
            </h2>
            <ol className="space-y-8">
              {thinking.map((t) => (
                <li key={t.topic}>
                  <h3 className="font-medium text-foreground">{t.topic}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </main>
      </div>
    </div>
  );
}
