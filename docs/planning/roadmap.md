# Roadmap

## Purpose & scope

Track Senet's milestones and distinguish verified, in-progress, and planned work. This site is an overview; detailed research/PoC planning lives in [senet-demo](https://github.com/Senet-code/senet-demo).

## Status legend

- **Completed (verified)** — visible in this repository.
- **In progress** — active, not finished/verified.
- **Planned / proposed** — objective or research direction, not implemented.

## Completed (verified)

- Repository initialization and MIT license.
- Documentation structure and root `README.md`.
- Responsive landing page migrated to Next.js (App Router, static export), React, TypeScript, and Tailwind CSS v4.
- GitHub Pages static export workflow (`.github/workflows/deploy-pages.yml`) verified on `main`.
- Visual overview refresh mapped to senet-demo direction + on-site research overview page (`/research/overview/`).

## In progress

- None currently (next deployment verification occurs on the next GitHub Actions run after push).

## Planned / proposed (research direction, senet-demo)

- **Foundation PoCs:** PoC-01 repository intelligence, PoC-02 agent execution, PoC-03 hybrid model gateway.
- **Stateful orchestration PoCs:** PoC-04 persistent project state, PoC-05 adaptive orchestration, PoC-06 selective replanning.
- **Evaluation PoC:** PoC-07 research evaluation harness.
- **Deferred / long-term:** broader SDLC factory capabilities, autonomous DevOps/maintenance, enterprise-scale deployment.

## Constraints (keep visible)

- No platform implementation, benchmarks, or experimental results in this repo.
- No claims of implemented model routing/integrations.
- Any team/metrics/findings added later must be verified.

## Related

- [Known Limitations](known-limitations.md)
- [Iteration Log](../development/iteration-log.md)
- [senet-demo PoC roadmap](https://github.com/Senet-code/senet-demo/blob/main/docs/06-implementation/proof-of-concept-roadmap.md)
