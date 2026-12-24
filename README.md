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

- Static HTML, CSS, and JavaScript (no framework or build step)
- GitHub Actions deployment workflow (`.github/workflows/deploy-pages.yml`; not yet run on GitHub)

**Target / not yet verified**

- GitHub Pages publishing from `docs/` (see [GitHub Pages Deployment](#github-pages-deployment))

**Proposed / not yet selected**

- Agent runtime, model providers, storage, and supporting services: **TODO** — no implementation exists to verify these.

## Repository Structure

```text
.
├── .github/workflows/             # GitHub Pages deployment workflow
├── AGENTS.md                      # Guidance for AI coding agents
├── LICENSE                        # MIT License
├── README.md                      # Project overview (this file)
├── index.html                     # Redirect to docs/
└── docs/                          # Documentation and published GitHub Pages site
    ├── index.html                 # Landing page entrypoint
    ├── robots.txt                 # Crawler access rules
    ├── assets/                    # CSS, JS, and images
    ├── getting-started/           # Overview and installation
    ├── architecture/              # Design and workflow notes
    ├── development/               # Guides and iteration log
    ├── research/                  # Research direction and related work
    ├── planning/                  # Roadmap and known limitations
    └── decisions/                 # Architecture decision records
```

See [`docs/development/project-structure.md`](docs/development/project-structure.md) for details.

## Installation & Local Development

No dependencies, build step, or package manager are required to work on the documentation site.

```bash
git clone https://github.com/Senet-code/Senet-code.github.io.git
cd Senet-code.github.io
python -m http.server 8000 --directory docs
```

Open `http://localhost:8000` in a browser. Alternatively, open `docs/index.html` directly in a browser; relative links and assets work from the filesystem, though a local server better matches GitHub Pages behavior.

Editing workflow:

1. Edit files under `docs/` (or root `README.md`).
2. Refresh the local server to preview.
3. Verify links, layout, and console output before pushing.

See [`docs/getting-started/installation.md`](docs/getting-started/installation.md) and [`docs/development/development-guide.md`](docs/development/development-guide.md).

## GitHub Pages Deployment

*Workflow configured; deployment has not yet been run or verified on GitHub.*

The site is published from `docs/` with no build step:

1. In GitHub repository **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
2. `.github/workflows/deploy-pages.yml` triggers on pushes to `main` and manual `workflow_dispatch`. It uses `actions/checkout`, `actions/configure-pages`, `actions/upload-pages-artifact` (path: `docs`), and `actions/deploy-pages`, with `contents: read`, `pages: write`, `id-token: write` permissions and single-deployment concurrency.
3. Expected published URL: `https://senet-code.github.io/` (derived from the repository name `Senet-code/Senet-code.github.io`).

A successful `Deploy to GitHub Pages` workflow run on GitHub is required before treating deployment as verified. See [`docs/development/development-guide.md`](docs/development/development-guide.md) for details.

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

- **Completed:** repository initialization, MIT license, root README, `docs/` skeleton, initial architecture and roadmap documentation, responsive landing page.
- **In progress:** GitHub Pages deployment configuration.
- **Planned:** platform architecture decisions, prototype implementation, research documentation.

See [`docs/planning/roadmap.md`](docs/planning/roadmap.md) and [`docs/planning/known-limitations.md`](docs/planning/known-limitations.md).

## Contributing

Contributions to documentation and the landing page are welcome. Please read [`docs/development/contribution-guide.md`](docs/development/contribution-guide.md) and [`AGENTS.md`](AGENTS.md) first, and avoid presenting proposed capabilities as implemented features.

## License

MIT — see [`LICENSE`](LICENSE). Copyright (c) 2026 Senet-code.
