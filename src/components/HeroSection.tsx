"use client";

import { useState } from "react";
import { SheenCard } from "./SheenCard";

type NodeId = "idea" | "req" | "orch" | "rev" | "ctx";

const NODE_DESCRIPTIONS: Record<NodeId, string> = {
  idea: "Natural-language input: starting intent and constraints supplied by the human engineer.",
  req: "Structured requirements (proposed): explicit, reviewable specifications derived from the idea.",
  orch: "Tasks & Agents (proposed): decomposes work and coordinates specialized agents with per-task model and tool selection.",
  rev: "Review & Validation (proposed): checks changes against requirements and routes human feedback back into iteration.",
  ctx: "Shared project context (proposed): keeps decisions and codebase knowledge connected across every lifecycle stage.",
};

export function HeroSection() {
  const [hoveredNode, setHoveredNode] = useState<NodeId | null>(null);
  const [lockedNode, setLockedNode] = useState<NodeId | null>(null);

  const activeNode = lockedNode ?? hoveredNode;
  const isEdgeActive = (tags: NodeId[]) => !activeNode || tags.includes(activeNode);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden py-16 md:py-24"
    >
      <div className="hero-ambient absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-[1120px] gap-12 px-5 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <p className="anim-rise anim-delay-1 mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Agentic SDLC Platform
          </p>
          <h1
            id="hero-title"
            className="anim-rise anim-delay-2 mb-5 text-[clamp(2.35rem,5vw,3.65rem)] font-bold leading-[1.05] tracking-[-0.04em] text-text"
          >
            From idea to <span className="text-accent">structured software</span>.
          </h1>
          <p className="anim-rise anim-delay-3 max-w-[58ch] text-[1.06rem] leading-relaxed text-text-muted">
            Senet aims to turn natural-language ideas into structured requirements,
            decomposable tasks, and reviewed implementations — coordinating specialized
            AI agents while keeping humans in control.
          </p>
          <div className="anim-rise anim-delay-4 mt-8 flex flex-wrap gap-3">
            <a
              href="#how-it-works"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-[0.94rem] font-semibold text-accent-ink transition-colors hover:bg-[#72e2d4]"
            >
              <span>Explore the Project</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <a
              href="https://github.com/Senet-code/Senet-code.github.io"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong px-5 py-2.5 text-[0.94rem] font-semibold text-text transition-colors hover:border-accent hover:bg-accent/10"
            >
              View GitHub Repository
            </a>
          </div>
          <p className="anim-rise anim-delay-5 surface-card mt-7 rounded-lg border border-border bg-bg-elevated px-4 py-3 text-sm leading-relaxed text-text-muted">
            <strong className="font-semibold text-text">Early-stage project.</strong>{" "}
            This repository currently hosts the documentation and landing page; the
            platform capabilities shown are design objectives, not implemented features.
          </p>
        </div>

        <SheenCard
          as="div"
          className="anim-rise anim-delay-4 rounded-xl border border-border bg-bg-elevated/92 p-4 sm:p-5"
        >
          <figure>
            <div className="mb-2 flex items-center justify-between gap-2 text-xs">
              <span className="font-mono uppercase tracking-wider text-text-muted">
                Proposed Conceptual Pipeline
              </span>
              {lockedNode && (
                <button
                  type="button"
                  onClick={() => setLockedNode(null)}
                  className="font-mono text-accent hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
            <div className="overflow-x-auto">
              <svg
                viewBox="0 0 640 270"
                role="img"
                aria-labelledby="hero-diagram-title hero-diagram-desc"
                className={`h-auto w-full min-w-[480px] ${activeNode ? "diagram-dimmed" : ""}`}
              >
                <title id="hero-diagram-title">Proposed Senet workflow overview</title>
                <desc id="hero-diagram-desc">
                  Conceptual pipeline: idea, requirements, agents and tasks, and review,
                  with a human feedback loop and a shared project context layer. All
                  components are proposed.
                </desc>
                <defs>
                  <marker
                    id="arrow-accent"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M0 1 L9 5 L0 9 z" fill="#56d4c4" />
                  </marker>
                  <marker
                    id="arrow-muted"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M0 1 L9 5 L0 9 z" fill="#34465a" />
                  </marker>
                </defs>

                {/* Base edges */}
                <path
                  className={`diagram-line svg-edge ${isEdgeActive(["idea", "req"]) ? "is-active" : ""}`}
                  d="M148 76 H172"
                  markerEnd="url(#arrow-accent)"
                />
                <path
                  className={`diagram-line svg-edge ${isEdgeActive(["req", "orch"]) ? "is-active" : ""}`}
                  d="M308 76 H332"
                  markerEnd="url(#arrow-accent)"
                />
                <path
                  className={`diagram-line svg-edge ${isEdgeActive(["orch", "rev"]) ? "is-active" : ""}`}
                  d="M468 76 H492"
                  markerEnd="url(#arrow-accent)"
                />
                <path
                  className={`diagram-line diagram-dash svg-edge ${isEdgeActive(["rev", "req"]) ? "is-active" : ""}`}
                  d="M560 108 V142 H242 V112"
                  markerEnd="url(#arrow-muted)"
                />
                <path
                  className={`diagram-line diagram-dash svg-edge ${isEdgeActive(["ctx", "req"]) ? "is-active" : ""}`}
                  d="M242 198 V176"
                  markerEnd="url(#arrow-muted)"
                />
                <path
                  className={`diagram-line diagram-dash svg-edge ${isEdgeActive(["ctx", "orch"]) ? "is-active" : ""}`}
                  d="M402 198 V176"
                  markerEnd="url(#arrow-muted)"
                />
                <path
                  className={`diagram-line diagram-dash svg-edge ${isEdgeActive(["ctx", "rev"]) ? "is-active" : ""}`}
                  d="M560 198 V176"
                  markerEnd="url(#arrow-muted)"
                />

                {/* Animated signal pulses */}
                <path
                  className={`flow-pulse svg-edge ${isEdgeActive(["idea", "req"]) ? "is-active" : ""}`}
                  d="M148 76 H172"
                />
                <path
                  className={`flow-pulse svg-edge ${isEdgeActive(["req", "orch"]) ? "is-active" : ""}`}
                  d="M308 76 H332"
                />
                <path
                  className={`flow-pulse svg-edge ${isEdgeActive(["orch", "rev"]) ? "is-active" : ""}`}
                  d="M468 76 H492"
                />
                <path
                  className={`flow-pulse svg-edge ${isEdgeActive(["rev", "req"]) ? "is-active" : ""}`}
                  d="M560 108 V142 H242 V112"
                />

                {/* Interactive nodes */}
                <g
                  className={`svg-node ${activeNode === "idea" ? "is-active" : ""}`}
                  onMouseEnter={() => setHoveredNode("idea")}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setLockedNode((prev) => (prev === "idea" ? null : "idea"))}
                >
                  <rect className="diagram-node" x="16" y="44" width="132" height="64" rx="8" />
                  <text className="diagram-label" x="82" y="72" textAnchor="middle">
                    Idea
                  </text>
                  <text className="diagram-meta" x="82" y="90" textAnchor="middle">
                    NATURAL LANGUAGE
                  </text>
                </g>

                <g
                  className={`svg-node ${activeNode === "req" ? "is-active" : ""}`}
                  onMouseEnter={() => setHoveredNode("req")}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setLockedNode((prev) => (prev === "req" ? null : "req"))}
                >
                  <rect className="diagram-node" x="176" y="44" width="132" height="64" rx="8" />
                  <text className="diagram-label" x="242" y="72" textAnchor="middle">
                    Requirements
                  </text>
                  <text className="diagram-meta" x="242" y="90" textAnchor="middle">
                    STRUCTURED
                  </text>
                </g>

                <g
                  className={`svg-node ${activeNode === "orch" ? "is-active" : ""}`}
                  onMouseEnter={() => setHoveredNode("orch")}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setLockedNode((prev) => (prev === "orch" ? null : "orch"))}
                >
                  <rect
                    className="diagram-node diagram-node-accent"
                    x="336"
                    y="44"
                    width="132"
                    height="64"
                    rx="8"
                  />
                  <text className="diagram-label" x="402" y="72" textAnchor="middle">
                    Tasks &amp; Agents
                  </text>
                  <text className="diagram-meta" x="402" y="90" textAnchor="middle">
                    ORCHESTRATION
                  </text>
                </g>

                <g
                  className={`svg-node ${activeNode === "rev" ? "is-active" : ""}`}
                  onMouseEnter={() => setHoveredNode("rev")}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setLockedNode((prev) => (prev === "rev" ? null : "rev"))}
                >
                  <rect className="diagram-node" x="496" y="44" width="128" height="64" rx="8" />
                  <text className="diagram-label" x="560" y="72" textAnchor="middle">
                    Review
                  </text>
                  <text className="diagram-meta" x="560" y="90" textAnchor="middle">
                    VALIDATION
                  </text>
                </g>

                <text className="diagram-meta" x="401" y="162" textAnchor="middle">
                  HUMAN FEEDBACK &amp; ITERATION
                </text>

                <g
                  className={`svg-node ${activeNode === "ctx" ? "is-active" : ""}`}
                  onMouseEnter={() => setHoveredNode("ctx")}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setLockedNode((prev) => (prev === "ctx" ? null : "ctx"))}
                >
                  <rect className="diagram-node" x="16" y="198" width="608" height="56" rx="8" />
                  <text className="diagram-label" x="320" y="222" textAnchor="middle">
                    Shared project context &amp; codebase knowledge
                  </text>
                  <text className="diagram-meta" x="320" y="240" textAnchor="middle">
                    MODEL &amp; TOOL SELECTION — PROPOSED SUPPORT LAYER
                  </text>
                </g>
              </svg>
            </div>
            <figcaption className="mt-3 rounded-md border border-border bg-bg/75 px-3 py-2 text-xs leading-relaxed text-text-muted">
              {activeNode ? (
                <>
                  <strong className="mr-1.5 font-mono uppercase text-accent">
                    {activeNode}
                  </strong>
                  {NODE_DESCRIPTIONS[activeNode]}
                </>
              ) : (
                "Figure 1 — Hover or click any node to inspect its proposed role. Conceptual design only; no platform components are implemented."
              )}
            </figcaption>
          </figure>
        </SheenCard>
      </div>
    </section>
  );
}
