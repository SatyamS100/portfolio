# Satyam Subham Sahoo — Portfolio (Lab Notebook)

Lightweight editorial portfolio built with **Astro**, **Markdown Content Collections**, and zero-dependency vanilla Canvas/SVG islands—designed to load fast, feel handcrafted, and stay easy to update.

## Structure

- **§ 01 Intro (Classical ML)** — Resume-at-a-glance intro + live click-to-fit OLS/quadratic regression plot (`src/components/RegressionPlot.astro`).
- **§ 02 Hobbies (Deep Learning)** — Interactive `4 → 4 → 8` MLP graph connecting core drives to thinking patterns to hobbies (`src/components/NeuralGraph.astro`).
- **§ 03 Work (Computer Vision)** — Object-detection gallery with viewfinder corner ticks, custom SVG technical plates (`src/components/ProjectFigure.astro`), domain filter, and full `/projects/[slug]` Model Card pages.
- **§ 04 CV Ledger & Skills** — Experience, education, honest domain-grouped skills, awards, and coursework (`src/data/profile.ts`).
- **§ 05 Lab Log** — Dated field notes (`src/content/log/*.md`) with status tags and a filterable `/log` archive.
- **§ 06 Contact** — One-click copy email, LinkedIn, GitHub, Codeforces, Resume PDF, and Formspree-ready contact form.
- **Reserved Act 4 (Agentic AI)** — Cleanly hidden behind `profile.features.agenticChat = false` (`src/components/AgenticSlot.astro`).

## Everyday Updates

| Task | Where |
| --- | --- |
| Post a new "what I'm up to" note | Add a `.md` file in `src/content/log/` |
| Add or edit a project | Add/edit a `.md` file in `src/content/projects/` |
| Update resume PDF | Drop your file at `public/resume.pdf` |
| Connect the contact form | Paste your Formspree URL in `profile.contactEndpoint` (`src/data/profile.ts`) |
| Edit bio, internships, skills, awards | `src/data/profile.ts` |
| Edit neural hobby graph nodes/notes | `src/data/neural.ts` |
| Turn on the future Agentic AI chat | Build the island inside `src/components/AgenticSlot.astro` and flip `profile.features.agenticChat` to `true` |

## Commands

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static production build into dist/
npm run preview  # preview dist/
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import it in Vercel — `vercel.json` is already configured (`npm run build` → `dist`).
3. When ready for Act 4 (LLM chat), add a Vercel serverless route under `api/chat.ts` or enable the Astro Vercel adapter.
