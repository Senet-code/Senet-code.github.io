# Senet

> An Agentic Software Development Lifecycle (SDLC) platform — turning natural-language ideas into structured, maintainable software projects.

Senet is an early-stage project. This repository currently contains the project's documentation and GitHub Pages landing page; the platform itself is not implemented here yet. Product capabilities described below are **objectives and roadmap items**, not available features.

## Contents

- [Overview](#overview)
- [Problem](#problem)
- [Proposed Solution](#proposed-solution)
- [Proposed Architecture](#proposed-architecture)
- [Proposed Workflow](#proposed-workflow)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Installation & Local Development](#installation--local-development)
- [GitHub Pages Deployment](#github-pages-deployment)
- [Documentation](#documentation)
- [Project Status & Roadmap](#project-status--roadmap)
- [Contributing](#contributing)
- [License](#license)

## Overview

Senet aims to transform software ideas into structured, maintainable projects through a coordinated agentic workflow. Its focus is on turning natural-language intent into requirements, decomposing work into tasks, coordinating specialized AI agents, and validating changes against the original requirements — with humans able to review and steer the process at each stage.

## Problem

AI-assisted development often breaks down across the full lifecycle:

- **Fragmented workflows:** isolated prompts and tools with no shared project context.
- **Context loss:** decisions and requirements are forgotten between stages.
- **Unreliable implementations:** generated code drifts from high-level requirements.
- **Inefficient resource use:** ad-hoc model and tool selection for tasks of different complexity.

## Proposed Solution

Senet proposes a structured, human-in-the-loop pipeline that preserves context from idea to review:

1. Translate natural-language ideas into structured requirements.
2. Decompose requirements into manageable development tasks.
3. Coordinate specialized agents across planning, implementation, and review.
4. Review implementation changes against the original requirements.
5. Maintain project context and codebase knowledge over time.
6. Select appropriate models and tools per task, with human feedback throughout.

These are design objectives. Implementation status is tracked in [`docs/planning/roadmap.md`](docs/planning/roadmap.md).

## Proposed Architecture

The following is a **conceptual design**, not a description of deployed components:

```mermaid
flowchart LR
    Idea["Natural-language idea"] --> Requirements["Requirements"]
    Requirements --> Planner["Task decomposition"]
    Planner --> Orchestrator["Agent orchestration"]
    Orchestrator --> Agents["Specialized agents"]
    Agents --> Validation["Validation & review"]
    Validation --> Feedback["Human feedback"]
    Feedback -.-> Requirements
    Context["Project context & codebase knowledge"] -.-> Planner
    Context -.-> Agents
    Models["Model & tool selection"] -.-> Orchestrator
```

See [`docs/architecture/overview.md`](docs/architecture/overview.md) and [`docs/architecture/system-design.md`](docs/architecture/system-design.md) for scope and open questions.

## Proposed Workflow

| Stage | Objective |
| --- | --- |
| Idea & requirements | Convert a natural-language idea into structured requirements |
| Planning & decomposition | Break requirements into tractable development tasks |
| Agent orchestration | Assign tasks to appropriate specialized agents |
| Implementation | Produce changes aligned with the task specification |
| Validation & review | Check changes against requirements and codebase context |
| Human feedback & iteration | Review, correct, and refine the plan or implementation |

Detailed notes: [`docs/architecture/workflow.md`](docs/architecture/workflow.md).

## Technology Stack

**Verified in this repository**

- Next.js (App Router, static export to `out/`)
- React, TypeScript, and Tailwind CSS v4
- GitHub Actions deployment workflow (`.github/workflows/deploy-pages.yml`) publishing `out/` to GitHub Pages (verified on `main`)

**Proposed / not yet selected**

- Agent runtime, model providers, storage, and supporting services: **TODO** — no implementation exists to verify these.

## Repository Structure

```text
.
├── .github/workflows/             # GitHub Pages deployment workflow
├── AGENTS.md                      # Guidance for AI coding agents
├── LICENSE                        # MIT License
├── README.md                      # Project overview (this file)
├── next.config.ts                 # Next.js static export configuration
├── package.json                   # Dependencies and npm scripts
├── package-lock.json              # Locked dependency versions
├── postcss.config.mjs             # PostCSS / Tailwind CSS v4 config
├── tsconfig.json                  # TypeScript configuration
├── index.html                     # Legacy redirect to docs/
├── public/                        # Static files copied to out/
│   └── robots.txt                 # Crawler access rules
├── src/                           # Next.js App Router landing page
│   ├── app/                       # Layout, global styles, and root page
│   └── components/                # UI and diagram components
└── docs/                          # Markdown documentation (plus legacy static files)
    ├── README.md                  # Documentation index
    ├── getting-started/           # Overview and installation
    ├── architecture/              # Design and workflow notes
    ├── development/               # Guides and iteration log
    ├── research/                  # Research direction and related work
    ├── planning/                  # Roadmap and known limitations
    ├── decisions/                 # Architecture decision records
    ├── index.html                 # Legacy static landing page entrypoint
    ├── robots.txt                 # Legacy crawler access rules
    └── assets/                    # Legacy CSS, JS, and images
```

See [`docs/development/project-structure.md`](docs/development/project-structure.md) for details.

## Installation & Local Development

Requires Node.js 22+ and `npm`.

```bash
git clone https://github.com/Senet-code/Senet-code.github.io.git
cd Senet-code.github.io
npm ci
npm run dev
```

Open `http://localhost:3000` in a browser. To verify the static export that GitHub Pages publishes:

```bash
npm run typecheck
npm run build
```

This generates static HTML, CSS, and JavaScript under `out/`.

See [`docs/getting-started/installation.md`](docs/getting-started/installation.md) and [`docs/development/development-guide.md`](docs/development/development-guide.md).

## GitHub Pages Deployment

The site is built as a static Next.js export (`output: "export"`) and published from `out/`:

1. In GitHub repository **Settings → Pages**, **Build and deployment → Source** is set to **GitHub Actions**.
2. `.github/workflows/deploy-pages.yml` (`Deploy GitHub Pages`) triggers on pushes to `main` and manual `workflow_dispatch`. Because this repository uses Git SHA-256 object format (which `actions/checkout@v4` does not support), it downloads the commit tarball via the GitHub API, sets up Node.js 22, runs `npm ci && npm run build`, and uploads `out/` via `actions/upload-pages-artifact@v3` for `actions/deploy-pages@v4`.
3. Published URL: `https://senet-code.github.io/` (verified via `Deploy GitHub Pages` run `51656197244` on `main`, commit `a2adb3b`).

See [`docs/development/development-guide.md`](docs/development/development-guide.md) for details.

## Documentation

- [Documentation index](docs/README.md)
- [Getting started](docs/getting-started/overview.md) · [Installation](docs/getting-started/installation.md)
- [Architecture overview](docs/architecture/overview.md) · [System design](docs/architecture/system-design.md) · [Workflow](docs/architecture/workflow.md)
- [Research overview](docs/research/research-overview.md) · [Related work](docs/research/related-work.md)
- [Roadmap](docs/planning/roadmap.md) · [Known limitations](docs/planning/known-limitations.md)
- [Development guide](docs/development/development-guide.md) · [Project structure](docs/development/project-structure.md) · [Contribution guide](docs/development/contribution-guide.md) · [Iteration log](docs/development/iteration-log.md)
- [Architecture decisions](docs/decisions/README.md)

## Project Status & Roadmap

**Current status:** documentation and responsive landing page. No Senet platform code, agents, or backend services exist in this repository.

- **Completed:** repository initialization, MIT license, root README, `docs/` skeleton, initial architecture and roadmap documentation, responsive Next.js landing page, GitHub Pages deployment workflow.
- **In progress:** none currently.
- **Planned:** platform architecture decisions, prototype implementation, research documentation.

See [`docs/planning/roadmap.md`](docs/planning/roadmap.md) and [`docs/planning/known-limitations.md`](docs/planning/known-limitations.md).

## Contributing

Contributions to documentation and the landing page are welcome. Please read [`docs/development/contribution-guide.md`](docs/development/contribution-guide.md) and [`AGENTS.md`](AGENTS.md) first, and avoid presenting proposed capabilities as implemented features.

## License

MIT — see [`LICENSE`](LICENSE). Copyright (c) 2026 Senet-code.
