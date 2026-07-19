# kevinshao.com

My personal site. One page: who I am, where I've been, what I'm doing next.

## How this was built

Vibe-coded with [Lovable](https://lovable.dev) and [Claude Code](https://claude.com/claude-code). Lovable handled the visual scaffolding; Claude Code handled structure, logic, and iteration.

The honest version: most of the work wasn't writing code, it was rejecting drafts. The hero statement went through four rounds of options before landing. The About section was workshopped sentence by sentence until it stopped sounding like AI and started sounding like me. The timeline went from a flat list to an accordion (killed it — clunky) to quick one-liners to the tap-to-expand vertical timeline it is now. Taste was the work.

## Stack

- [TanStack Start](https://tanstack.com/start) + React
- Tailwind CSS
- Fonts: Fraunces (display), Inter Tight (body), JetBrains Mono (labels)
- Photos: mine — Fujifilm X-T30 II/III, Canon G7X, iPhone
- Deployed on Vercel

## Structure

Everything lives in `src/routes/index.tsx` — hero, about, timeline, projects, photos, contact — with data (timeline entries, photo captions, project cards) as plain arrays at the top of the file, so editing content never means touching markup.
