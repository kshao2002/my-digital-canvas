# My Digital Canvas — Claude Code Context

## Project Overview
Personal website with four sections: About, Resume, Photography Portfolio, and Personal Interests.
Built with Lovable (Vite + TypeScript + Bun), deployed via GitHub.

## Tech Stack
- Framework: Vite + TypeScript
- Package manager: Bun
- Styling: Tailwind CSS
- Deployment: Lovable / Vercel

## Project Structure
- `/src/pages/` — page components (About, Resume, Portfolio, Interests)
- `/src/components/` — shared UI components
- `/src/assets/` — images, fonts, static files

## Site Sections
1. **About** — personal bio and introduction
2. **Resume** — professional work history, skills, education
3. **Photography Portfolio** — masonry grid layout, image gallery
4. **Personal Interests** — hobbies, projects, things I care about

## Design Preferences
- Aesthetic: minimal and clean
- Layout: multi-page with top navigation
- Portfolio: masonry (Pinterest-style) photo grid

## Coding Preferences
- Use functional React components with hooks
- Keep components small and single-purpose
- Tailwind for all styling
- Commit messages: short, lowercase, present tense (e.g. "add resume section")

## Dev Commands
- `bun run dev -- --port 8080` — start local dev server
- `bun run build` — production build
