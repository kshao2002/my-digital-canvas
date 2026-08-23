# My Digital Canvas — Claude Code Context

## Project Overview
Personal website ("My Digital Canvas") blending professional and personal content.
Built with Lovable (visual/UI) + Claude Code (structure/logic), following the dual-tool workflow at carolmonroe.com/blog/lovable-claude-code-workflow.
GitHub repo: kshao2002/my-digital-canvas
Local repo: ~/Desktop/website

## Tech Stack
- Framework: Vite + TypeScript
- Package manager: Bun
- Styling: Tailwind CSS
- Deployment: Lovable / Vercel
- No Supabase — static frontend only

## Dev Commands
- `bun run dev -- --port 8080` — start local dev server (runs on port 8080)
- `bun run build` — production build
- `git add . && git commit -m "message" && git push` — save and push to GitHub

## Workflow Rules
- Always run `git pull` before starting local work — Lovable auto-pushes to GitHub
- Lovable handles: visual/UI changes (auto-pushed to GitHub)
- Claude Code handles: structural and logic changes (manually committed and pushed)
- GitHub CLI (`gh`) interactive auth must be run from a regular Terminal, not Claude Code's shell

## Site Structure
Three-page layout:
- `/` — scrolling home page with sections: About, Experience, Projects, Contact
- `/photos` — Photography portfolio with masonry/Pinterest-style grid
- `/interests` — Personal interests page

## Design Preferences
- Aesthetic: minimal and clean
- Navigation: multi-page with sidebar navigation on home
- Portfolio: masonry (Pinterest-style) photo grid

## Coding Preferences
- Functional React components with hooks
- Components: small and single-purpose
- Tailwind for all styling (no inline styles unless necessary)
- Commit messages: short, lowercase, present tense (e.g. "fix scroll spy offset")

## Known Issues / Active Work
- Scroll spy issue: active section highlight in left sidebar only triggers at the very
  bottom of the page for the Contact section, rather than when it enters the upper viewport.
  Root cause is likely the Intersection Observer threshold or rootMargin needing adjustment.

## Project Structure
- `/src/pages/` — page components
- `/src/components/` — shared UI components
- `/src/assets/` — images, fonts, static files
