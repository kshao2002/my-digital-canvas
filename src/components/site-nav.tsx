import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Home", exact: true },
  { to: "/photos", label: "Photos", exact: false },
  { to: "/interests", label: "Interests", exact: false },
  { to: "/contact", label: "Contact", exact: false },
] as const;

export function SiteNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-6 py-4 md:px-12 lg:px-24">
        <Link
          to="/"
          className="text-sm font-medium tracking-tight text-foreground transition-colors hover:text-mint"
        >
          Kevin Shao
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-muted-foreground transition-colors hover:text-foreground"
              activeOptions={{ exact: l.exact }}
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
