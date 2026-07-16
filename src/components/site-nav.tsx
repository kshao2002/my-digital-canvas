import { useState } from "react";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#interests", label: "Interests" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-6 py-4 md:px-12 lg:px-24">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="text-sm font-medium tracking-tight text-foreground transition-colors hover:text-mint"
        >
          Kevin Shao
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 text-sm md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:kshao2002@gmail.com"
            className="inline-flex items-center gap-1.5 rounded-full border border-foreground/70 px-3.5 py-1.5 text-xs font-medium tracking-tight text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            Say hello <span aria-hidden>→</span>
          </a>
        </nav>

        {/* Hamburger */}
        <button
          className="flex flex-col items-center justify-center gap-[5px] p-2 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span
            className={`block h-px w-5 bg-foreground transition-all duration-300 ${
              open ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-5 bg-foreground transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-5 bg-foreground transition-all duration-300 ${
              open ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`overflow-hidden border-t border-border/70 bg-background/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-border/40 py-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:kshao2002@gmail.com"
            onClick={() => setOpen(false)}
            className="py-3.5 text-sm font-medium text-foreground"
          >
            Say hello →
          </a>
        </nav>
      </div>
    </header>
  );
}
