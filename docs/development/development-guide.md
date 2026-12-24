# Development Guide

## Purpose & Scope

Explain how to work on this repository's documentation and static site, and how GitHub Pages deployment is configured.

## Local Workflow

```bash
python -m http.server 8000 --directory docs
```

Edit files under `docs/`, refresh `http://localhost:8000`, and verify links, layout, and console output. See [Installation](../getting-started/installation.md).

## Conventions

- Plain HTML, CSS, and JavaScript; no framework, package manager, or build step.
- Use relative links so the site works both locally and under the GitHub Pages URL.
- Keep documentation claims aligned with the actual repository state; label proposed work clearly.
- Update [Iteration Log](iteration-log.md) and [Roadmap](../planning/roadmap.md) when project status changes.

## GitHub Pages Deployment

*Workflow configured in `.github/workflows/deploy-pages.yml`; not yet verified on GitHub.*

- **Source:** GitHub Actions (set under Settings → Pages → Build and deployment).
- **Workflow:** `.github/workflows/deploy-pages.yml`, triggered on pushes to `main` and `workflow_dispatch`.
- **Published artifact:** the `docs/` directory uploaded directly (no build step).
- **Expected URL:** `https://senet-code.github.io/`
- **Permissions:** `contents: read`, `pages: write`, `id-token: write`.
- **Concurrency:** one deployment at a time, without cancelling an in-progress deployment.

Do not report deployment as successful until a workflow run completes on GitHub.

## TODO

- [ ] Verify the workflow after merging to `main`.
- [ ] Add automated link/HTML checks if the site grows.

## Related

- [Project Structure](project-structure.md)
- [Contribution Guide](contribution-guide.md)
- [Iteration Log](iteration-log.md)
