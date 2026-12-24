# Architecture Decisions

## Purpose & Scope

Architecture Decision Records (ADRs) capture significant technical choices, their context, and their consequences. No platform ADRs exist yet.

## Status

**Skeleton / TODO.**

## Recorded Decisions

None yet. When adding a decision, use a numbered file such as `0001-title.md` with sections for Context, Decision, Consequences, and Alternatives.

## Decisions Made So Far (Documentation Site)

- **Static site with no build system:** verified — the repository contains plain HTML, CSS, and JavaScript with no package manifests or tooling.
- **Publish `docs/` via GitHub Actions artifact:** implemented in `.github/workflows/deploy-pages.yml`; not yet deployed or verified on GitHub. Root `index.html` redirects to `docs/`.

## Related

- [Architecture Overview](../architecture/overview.md)
- [Development Guide](../development/development-guide.md)
- [Iteration Log](../development/iteration-log.md)
