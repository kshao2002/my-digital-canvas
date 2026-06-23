import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kevin Shao" },
      { name: "description", content: "Get in touch." },
      { property: "og:title", content: "Contact — Kevin Shao" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-6 py-16 md:px-12 lg:px-24">
      <div className="max-w-md">
        <h1 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Contact
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The inbox is open. Best for slow conversations, project enquiries,
          and the occasional kind note.
        </p>
        <a
          href="mailto:kshao2002@gmail.com"
          className="mt-8 inline-flex items-center gap-2 border-b border-mint/40 pb-1 text-base font-medium text-foreground hover:border-mint hover:text-mint transition-colors"
        >
          kshao2002@gmail.com <span aria-hidden>→</span>
        </a>

        <div className="mt-12 flex gap-6 text-sm text-muted-foreground">
          <a
            href="https://linkedin.com/in/kevin-shao"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </div>
  );
}
