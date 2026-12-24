# Known Limitations

## Purpose & Scope

Record honest constraints and gaps in the current repository so contributors and visitors do not mistake objectives for delivered functionality.

## Current Limitations

- **No platform implementation:** no agent runtime, orchestration engine, model integration, API, or backend exists in this repository.
- **No verified architecture or benchmarks:** diagrams describe proposed concepts only; no performance or quality measurements exist.
- **No team roster:** contributor and team information has not been published; do not invent profiles.
- **No research results:** research material is a direction, not completed work.
- **Deployment unverified:** `.github/workflows/deploy-pages.yml` exists (updated for Next.js static export into `out/`), but has not yet been executed on GitHub and repository Pages source is not configured here.
- **Static hosting only:** GitHub Pages serves static files exported to `out/`; server-side Next.js features (API routes, Server Actions, middleware, runtime SSR) are unavailable.

## TODO

- [ ] Update this list as implementation progresses.
- [ ] Document known technical constraints once components are built.

## Related

- [Roadmap](roadmap.md)
- [Architecture Overview](../architecture/overview.md)
- [Research Overview](../research/research-overview.md)
