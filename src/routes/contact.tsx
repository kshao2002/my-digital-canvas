import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kevin Shao" },
      { name: "description", content: "Say hello, ask a question, or send a postcard. The kettle is on." },
      { property: "og:title", content: "Contact — Kevin Shao" },
      { property: "og:description", content: "Say hello, ask a question, or send a postcard. The kettle is on." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const channels = [
  { label: "Email", value: "hello@example.com", href: "mailto:hello@example.com", note: "Best for slow conversations and project enquiries." },
  { label: "Instagram", value: "@your.handle", href: "#", note: "Mostly photographs, occasionally a story." },
  { label: "LinkedIn", value: "/in/your-name", href: "#", note: "For work things and quiet introductions." },
];

function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <p className="mb-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
      <h1 className="font-display text-balance text-5xl leading-[1.05] text-foreground md:text-6xl">
        Say hello.
        <br />The kettle is on.
      </h1>
      <p className="mt-6 max-w-xl text-pretty text-muted-foreground">
        I read every note that finds its way in. I try to reply within a week —
        usually with a cup of coffee in hand.
      </p>

      <ul className="mt-14 divide-y divide-border border-y border-border">
        {channels.map((c) => (
          <li key={c.label}>
            <a
              href={c.href}
              className="group grid gap-2 py-6 transition-colors hover:bg-secondary/40 md:grid-cols-12 md:items-baseline md:gap-8 md:px-2"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground md:col-span-2">
                {c.label}
              </span>
              <span className="font-display text-2xl text-foreground transition-colors group-hover:text-clay md:col-span-5">
                {c.value}
              </span>
              <span className="text-sm text-muted-foreground md:col-span-5 md:text-right">
                {c.note}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-16 rounded-sm border border-border bg-secondary/40 p-8 md:p-10">
        <p className="font-display text-2xl italic leading-snug text-foreground">
          If you'd rather send something analogue, a postcard always works.
          Ask me by email and I'll send you an address.
        </p>
      </div>
    </div>
  );
}
