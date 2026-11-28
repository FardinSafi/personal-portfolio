# Fardin Abrar Safi — Workshop Portfolio

Interactive maker-style portfolio: a workbench home where each station opens its own room (experience, projects, research, about, recommendations, contact). Built for recruiters who skim fast and click what matters.

**Live (after you connect GitHub Pages):** point Pages at this repo’s `dist` (or the included Actions workflow).

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- React Router (`HashRouter` — works on GitHub Pages without server rewrites)
- Framer Motion (station motion, page transitions, drawers)

## Local development

```bash
npm install
npm run dev
```

Dev server: [http://127.0.0.1:4177](http://127.0.0.1:4177)

```bash
npm run build
npm run preview
```

## Edit content

| What | Where |
|------|--------|
| Name, bio, links, education | [`src/data/profile.ts`](src/data/profile.ts) |
| Jobs | [`src/data/experience.ts`](src/data/experience.ts) |
| Projects | [`src/data/projects.ts`](src/data/projects.ts) |
| Research | [`src/data/research.ts`](src/data/research.ts) |
| Coursework | [`src/data/coursework.ts`](src/data/coursework.ts) |
| Skills | [`src/data/skills.ts`](src/data/skills.ts) |
| Recommendation images | [`src/data/recommendations.ts`](src/data/recommendations.ts) + [`public/assets/`](public/assets/) |
| CV / headshot | [`public/assets/`](public/assets/) |

## GitHub Pages

This project uses `base: './'` and hash routes (`/#/experience`), so it works as a project site or user site.

### Option A — GitHub Action (recommended)

1. Push this repo to GitHub.
2. Settings → Pages → Source: **GitHub Actions**.
3. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys `dist` on every push to `main`.

### Option B — Deploy `dist` manually

```bash
npm run build
# upload / commit the contents of dist/ to your Pages branch
```

If you previously used `https://fardinsafi.github.io/personal-portfolio/`, either replace that repo’s contents with this project or update your custom domain / Pages settings to this repo.

## Routes

| Path | Station |
|------|---------|
| `/#/` | Workbench home |
| `/#/experience` | Tool Rack |
| `/#/projects` | Project Crates |
| `/#/research` | Blueprint Desk |
| `/#/coursework` | Course Binder |
| `/#/about` | Name Badge |
| `/#/recommendations` | Corkboard |
| `/#/contact` | Call Bell |
