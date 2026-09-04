# Atthachai Phanuthat — Portfolio

A personal portfolio site. Plain **Vite + React 19 + TypeScript + Tailwind CSS v4 + React Router** — no framework-specific platform tooling, no unused dependencies.

## Stack

- [Vite](https://vite.dev/) — build tool / dev server
- [React 19](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`, CSS-first config in `src/styles.css`)
- [React Router v7](https://reactrouter.com/) — client-side routing
- [lucide-react](https://lucide.dev/) — icons

## Getting started

```bash
npm install
npm run dev       # http://localhost:8080
```

Other scripts:

```bash
npm run build      # typecheck + production build to dist/
npm run preview    # preview the production build locally
npm run lint        # eslint
npm run format      # prettier --write
```

## Project structure

```
src/
  components/    # SiteShell (nav/layout), ProjectGrid, NotFound, social icons, error boundary
  data/           # site.ts (bio/socials), projects.ts (portfolio content)
  pages/          # Home, About, ProjectPage — one component per route
  App.tsx         # route table
  main.tsx        # entry point
public/
  projects/       # project images, referenced by data/projects.ts
```

To add or edit a project, edit `src/data/projects.ts` and drop images in `public/projects/<slug>/`.

## Deploying to Vercel

This repo builds to a static `dist/` folder and needs no server runtime.

1. Push this repo to GitHub.
2. Import it in [Vercel](https://vercel.com/new) — it auto-detects Vite (build command `npm run build`, output directory `dist`). No extra configuration needed.
3. `vercel.json` is included so client-side routes (e.g. `/about`, `/some-project-slug`) resolve correctly on refresh/direct link instead of 404ing.

Or via CLI:

```bash
npm i -g vercel
vercel
```
