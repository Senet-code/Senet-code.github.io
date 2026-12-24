# AGENTS.md

- GitHub Pages user site (`Senet-code.github.io`): Next.js (App Router, static export to `out/`) with React, TypeScript, and Tailwind CSS v4 under `src/`, while Markdown project documentation remains under `docs/`.
- Commands: `npm ci` to install, `npm run dev` for local development, `npm run typecheck` to check types, and `npm run build` to generate the static export in `out/`.
- GitHub Pages deployment is via `.github/workflows/deploy-pages.yml` running `npm ci && npm run build` and uploading `out/` (Pages source: GitHub Actions).
- Because GitHub Pages serves static files only, keep `output: "export"` and `images: { unoptimized: true }` in `next.config.ts`, and do not rely on server-only Next.js features (API routes, Server Actions, middleware, runtime SSR).
- Senet platform features, architecture components, stack, team, and research described in `README.md` and `docs/` are objectives/roadmap, not implemented code. Never present them as available functionality or fabricate profiles, metrics, or findings.
- Keep `README.md`, `docs/planning/roadmap.md`, `docs/planning/known-limitations.md`, and `docs/development/iteration-log.md` synchronized when changing project status.
