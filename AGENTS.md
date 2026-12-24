# AGENTS.md

- Static GitHub Pages user site (`Senet-code.github.io`): documentation and site live under `docs/`, with `docs/index.html` as the published entrypoint. Root `index.html` redirects to `docs/`.
- Plain HTML/CSS/JS with no package manager, dependencies, build step, tests, linters, or CI workflows — don't invent build or test commands. Preview with `python -m http.server 8000 --directory docs`; GitHub Pages deployment is via `.github/workflows/deploy-pages.yml` uploading `docs/` (Pages source: GitHub Actions).
- Senet platform features, architecture components, stack, team, and research described in `README.md` and `docs/` are objectives/roadmap, not implemented code. Never present them as available functionality or fabricate profiles, metrics, or findings.
- Keep `README.md`, `docs/planning/roadmap.md`, `docs/planning/known-limitations.md`, and `docs/development/iteration-log.md` synchronized when changing project status.
