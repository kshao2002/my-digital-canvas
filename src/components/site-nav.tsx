import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#interests", label: "Interests" },
  { href: "#experience", label: "Places" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground transition-colors hover:text-mint"
        >
          Kevin Shao
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-mint"
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:kshao2002@gmail.com"
            className="border-b border-foreground pb-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground transition-colors hover:border-mint hover:text-mint"
          >
            Say hello →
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
        className={`overflow-hidden border-t border-border bg-background/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-border py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-mint"
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:kshao2002@gmail.com"
            onClick={() => setOpen(false)}
            className="py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground"
          >
            Say hello →
          </a>
        </nav>
      </div>
    </header>
  );
}
