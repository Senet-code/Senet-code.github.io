# Project Structure

## Purpose & Scope

Describe the ownership of top-level and `docs/` directories so contributors know where changes belong.

## Layout

```text
.
├── AGENTS.md                   # Guidance for AI coding agents
├── LICENSE                     # MIT License
├── README.md                   # Project overview and navigation
├── index.html                  # Redirect to docs/
├── .github/workflows/          # GitHub Pages deployment workflow
└── docs/                       # Documentation and published site root
    ├── README.md               # Documentation index
    ├── index.html              # Landing page entrypoint
    ├── robots.txt              # Crawler access rules
    ├── assets/
    │   ├── css/                # Stylesheets
    │   ├── js/                 # Scripts
    │   └── images/             # Images and diagrams
    ├── getting-started/        # Overview and installation
    ├── architecture/           # Proposed architecture, design, workflow
    ├── development/            # Guides and iteration log
    ├── research/               # Research direction and related work
    ├── planning/               # Roadmap and known limitations
    └── decisions/              # Architecture decision records
```

## Ownership

- **Root `README.md`:** canonical project overview, setup, and deployment instructions.
- **`docs/index.html` + `assets/`:** the published landing page and its visual assets.
- **`docs/*/*.md`:** topic-specific documentation; link back to the root README and documentation index.
- **`docs/development/iteration-log.md`:** chronological record of each implementation iteration.
- **`.github/workflows/deploy-pages.yml`:** GitHub Pages deployment (configuration in progress).

## TODO

- [ ] Update this layout if platform source directories are added.

## Related

- [Documentation Index](../README.md)
- [Development Guide](development-guide.md)
