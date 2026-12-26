# Senet

> A proposed project-aware adaptive engineering platform for agentic software development (graduation project, early-stage).

Senet is an early-stage project. This repository hosts the **visual overview site** (Next.js static export) and lightweight planning/docs. The **full technical/research documentation** lives in [`Senet-code/senet-demo`](https://github.com/Senet-code/senet-demo). Platform capabilities described here are **proposed design/research objectives**, not implemented features.

## What this repo contains

- **Landing overview:** `src/app/page.tsx` (published as the site homepage)
- **Visual research overview:** `src/app/research/overview/page.tsx`
- **Project docs (short):** roadmap, limitations, architecture/research overviews, development notes under `docs/`
- **Deployment workflow:** `.github/workflows/deploy-pages.yml` (GitHub Pages, configured; deployment verification pending on GitHub)

## What Senet aims to explore (proposed)

Senet's initial direction (from senet-demo) is a **project-aware adaptive engineering platform** for evolving software repositories:

- Keep revision-aware project evidence (requirements, dependencies, decisions, validation).
- Decompose work and adapt plans when project evidence changes.
- Select agent/model/tool allocations under explicit constraints (proposed).
- Validate changes and keep human review/approval in the loop.

Long-term vision: extend the same foundation toward a fuller agentic SDLC/software factory. **No runtime, orchestration engine, model routing, or benchmark results are implemented in this repository.**

## Local development

```bash
npm ci
npm run dev
```

Quality/build:

```bash
npm run typecheck
npm run build
```

`npm run build` generates the static export in `out/`.

## Key links

- Website repo: https://github.com/Senet-code/Senet-code.github.io
- Full technical docs: https://github.com/Senet-code/senet-demo
- Roadmap: [`docs/planning/roadmap.md`](docs/planning/roadmap.md)
- Known limitations: [`docs/planning/known-limitations.md`](docs/planning/known-limitations.md)
- Iteration log: [`docs/development/iteration-log.md`](docs/development/iteration-log.md)

## Status

- **Verified here:** static overview site, docs, Pages workflow config.
- **Proposed (not implemented):** Senet platform capabilities, integrations, adaptive routing, experimental results.
- **Unverified:** successful GitHub Pages deployment run on GitHub.

## Contributing / license

See [`docs/development/contribution-guide.md`](docs/development/contribution-guide.md) and [`AGENTS.md`](AGENTS.md). Do not present proposed capabilities as implemented.

MIT — see [`LICENSE`](LICENSE).
