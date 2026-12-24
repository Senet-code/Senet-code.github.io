# Architecture Overview

## Purpose & Scope

Describe Senet's **proposed** architectural direction and make explicit what is verified in the repository versus what is still a design concept. No architecture described here is implemented.

## Status

**Proposed / unimplemented.** The repository currently contains only static documentation and a landing page. There are no deployed components, services, or data stores.

## Verified in This Repository

- Static HTML/CSS/JS documentation site under `docs/`.
- GitHub Pages publishing from `docs/` via GitHub Actions (configuration in progress; see [Iteration Log](../development/iteration-log.md)).

## Proposed Concepts

- **Requirements intake:** convert natural-language ideas into structured requirements.
- **Planning and decomposition:** split requirements into manageable tasks.
- **Agent orchestration:** coordinate specialized agents across the SDLC.
- **Context and knowledge:** maintain project context and codebase knowledge across stages.
- **Model and tool selection:** choose appropriate models/tools for each task.
- **Validation and human oversight:** review changes against requirements and incorporate human feedback.

These are product objectives; component boundaries, interfaces, and technologies are **TODO**.

## Diagram

A conceptual overview is shown in the [root README](../../README.md#proposed-architecture). Detailed diagrams are **TODO** pending architecture decisions.

## Open Questions

- [ ] What runtime and language will implement the orchestration layer?
- [ ] How is project context represented, stored, and updated?
- [ ] Which model providers and tools are supported, and how is selection made?
- [ ] What interfaces exist for human review and approval?

## Related

- [System Design](system-design.md)
- [Workflow](workflow.md)
- [Architecture Decisions](../decisions/README.md)
- [Roadmap](../planning/roadmap.md)
