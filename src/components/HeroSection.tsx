"use client";

import { useState } from "react";
import { SheenCard } from "./SheenCard";

type NodeId = "change" | "evidence" | "plan" | "validate" | "state" | "human";

const NODE_DESCRIPTIONS: Record<NodeId, string> = {
  change: "A requirement, code, or dependency change tied to a specific repository revision.",
  evidence: "Proposed project evidence: relevant files, dependencies, prior decisions, and available checks.",
  plan: "Proposed planning/assignment: decompose work and pick eligible agent/model/tool combinations with rationale.",
  validate: "Proposed execution and validation: run bounded work and record passed, failed, skipped, or unknown outcomes.",
  state: "Proposed persistent project state: facts, dependencies, decisions, and validation results with provenance.",
  human: "Human review/approval at risk points; uncertain impact can be escalated instead of auto-applied.",
};

export function HeroSection() {
  const [hoveredNode, setHoveredNode] = useState<NodeId | null>(null);
  const [lockedNode, setLockedNode] = useState<NodeId | null>(null);
  const activeNode = lockedNode ?? hoveredNode;
  const isEdgeActive = (tags: NodeId[]) => !activeNode || tags.includes(activeNode);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden py-16 md:py-24">
      <div className="hero-ambient absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-[1120px] gap-12 px-5 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <p className="anim-rise anim-delay-1 mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Proposed agentic SDLC platform / overview
          </p>
          <h1 id="hero-title" className="anim-rise anim-delay-2 mb-5 text-[clamp(2.35rem,5vw,3.65rem)] font-bold leading-[1.05] tracking-[-0.04em] text-text">
            Keep software change <span className="text-accent">in context</span>.
          </h1>
          <p className="anim-rise anim-delay-3 max-w-[60ch] text-[1.06rem] leading-relaxed text-text-muted">
            Senet is a graduation-project direction for a project-aware adaptive engineering platform. It aims to connect requirements, code relationships, agent actions, and validation evidence so evolving repositories can be changed with clearer decisions and human control.
          </p>
          <div className="anim-rise anim-delay-4 mt-8 flex flex-wrap gap-3">
            <a href="#how-it-works" className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-[0.94rem] font-semibold text-accent-ink transition-colors hover:bg-[#72e2d4]">
              <span>See the concept</span>
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
            <a href="https://github.com/Senet-code/senet-demo" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong px-5 py-2.5 text-[0.94rem] font-semibold text-text transition-colors hover:border-accent hover:bg-accent/10">
              Full technical docs (senet-demo)
            </a>
          </div>
          <div className="anim-rise anim-delay-5 mt-6 flex flex-wrap gap-2" aria-label="Project status">
            <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.04em] text-accent">Now: Hypothesis B (proposed)</span>
            <span className="rounded-full border border-border-strong bg-bg-subtle px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.04em] text-text-muted">Vision: Hypothesis A</span>
            <span className="rounded-full border border-border-strong bg-bg-subtle px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.04em] text-text-muted">Platform not implemented</span>
          </div>
          <p className="anim-rise anim-delay-5 surface-card mt-5 rounded-lg border border-border bg-bg-elevated px-4 py-3 text-sm leading-relaxed text-text-muted">
            <strong className="font-semibold text-text">Honest scope.</strong> This site is a visual overview. Capabilities shown are design/research objectives from senet-demo, not implemented features.
          </p>
        </div>

        <SheenCard as="div" className="anim-rise anim-delay-4 rounded-xl border border-border bg-bg-elevated/92 p-4 sm:p-5">
          <figure>
            <div className="mb-2 flex items-center justify-between gap-2 text-xs">
              <span className="font-mono uppercase tracking-wider text-text-muted">Proposed: change-aware orchestration</span>
              {lockedNode && <button type="button" onClick={() => setLockedNode(null)} className="font-mono text-accent hover:underline">Reset</button>}
            </div>
            <div className="overflow-x-auto">
              <svg viewBox="0 0 700 320" role="img" aria-labelledby="hero-diagram-title hero-diagram-desc" className={`h-auto w-full min-w-[520px] ${activeNode ? "diagram-dimmed" : ""}`}>
                <title id="hero-diagram-title">Proposed Senet change-aware workflow</title>
                <desc id="hero-diagram-desc">A change flows through project evidence, planning/assignment, and validation. Persistent project state and human review support selective replanning.</desc>
                <defs>
                  <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#56d4c4" /></marker>
                  <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#34465a" /></marker>
                </defs>

                <path className={`diagram-line svg-edge ${isEdgeActive(["change", "evidence"]) ? "is-active" : ""}`} d="M140 81 H166" markerEnd="url(#arrow-accent)" />
                <path className={`diagram-line svg-edge ${isEdgeActive(["evidence", "plan"]) ? "is-active" : ""}`} d="M310 81 H336" markerEnd="url(#arrow-accent)" />
                <path className={`diagram-line svg-edge ${isEdgeActive(["plan", "validate"]) ? "is-active" : ""}`} d="M490 81 H516" markerEnd="url(#arrow-accent)" />
                <path className={`diagram-line diagram-dash svg-edge ${isEdgeActive(["validate", "plan"]) ? "is-active" : ""}`} d="M600 110 V150 H415 V114" markerEnd="url(#arrow-muted)" />
                <path className={`diagram-line diagram-dash svg-edge ${isEdgeActive(["state", "evidence"]) ? "is-active" : ""}`} d="M240 198 V150" markerEnd="url(#arrow-muted)" />
                <path className={`diagram-line diagram-dash svg-edge ${isEdgeActive(["state", "plan"]) ? "is-active" : ""}`} d="M415 198 V170" markerEnd="url(#arrow-muted)" />
                <path className={`diagram-line diagram-dash svg-edge ${isEdgeActive(["state", "validate"]) ? "is-active" : ""}`} d="M530 198 V150" markerEnd="url(#arrow-muted)" />
                <path className={`diagram-line diagram-dash svg-edge ${isEdgeActive(["validate", "human"]) ? "is-active" : ""}`} d="M600 162 V194" markerEnd="url(#arrow-muted)" />
                <path className={`flow-pulse svg-edge ${isEdgeActive(["change", "evidence"]) ? "is-active" : ""}`} d="M140 81 H166" />
                <path className={`flow-pulse svg-edge ${isEdgeActive(["evidence", "plan"]) ? "is-active" : ""}`} d="M310 81 H336" />
                <path className={`flow-pulse svg-edge ${isEdgeActive(["plan", "validate"]) ? "is-active" : ""}`} d="M490 81 H516" />
                <path className={`flow-pulse svg-edge ${isEdgeActive(["validate", "plan"]) ? "is-active" : ""}`} d="M600 110 V150 H415 V114" />

                <g className={`svg-node ${activeNode === "change" ? "is-active" : ""}`} onMouseEnter={() => setHoveredNode("change")} onMouseLeave={() => setHoveredNode(null)} onClick={() => setLockedNode((p) => (p === "change" ? null : "change"))}>
                  <rect className="diagram-node" x="20" y="52" width="120" height="58" rx="8" />
                  <text className="diagram-label" x="80" y="78" textAnchor="middle">Change</text>
                  <text className="diagram-meta" x="80" y="96" textAnchor="middle">REQ / CODE / DEP</text>
                </g>
                <g className={`svg-node ${activeNode === "evidence" ? "is-active" : ""}`} onMouseEnter={() => setHoveredNode("evidence")} onMouseLeave={() => setHoveredNode(null)} onClick={() => setLockedNode((p) => (p === "evidence" ? null : "evidence"))}>
                  <rect className="diagram-node" x="170" y="52" width="140" height="58" rx="8" />
                  <text className="diagram-label" x="240" y="78" textAnchor="middle">Project evidence</text>
                  <text className="diagram-meta" x="240" y="96" textAnchor="middle">STATE + CONTEXT</text>
                </g>
                <g className={`svg-node ${activeNode === "plan" ? "is-active" : ""}`} onMouseEnter={() => setHoveredNode("plan")} onMouseLeave={() => setHoveredNode(null)} onClick={() => setLockedNode((p) => (p === "plan" ? null : "plan"))}>
                  <rect className="diagram-node diagram-node-accent" x="340" y="52" width="150" height="58" rx="8" />
                  <text className="diagram-label" x="415" y="78" textAnchor="middle">Plan &amp; assign</text>
                  <text className="diagram-meta" x="415" y="96" textAnchor="middle">AGENT + MODEL</text>
                </g>
                <g className={`svg-node ${activeNode === "validate" ? "is-active" : ""}`} onMouseEnter={() => setHoveredNode("validate")} onMouseLeave={() => setHoveredNode(null)} onClick={() => setLockedNode((p) => (p === "validate" ? null : "validate"))}>
                  <rect className="diagram-node" x="520" y="52" width="160" height="58" rx="8" />
                  <text className="diagram-label" x="600" y="78" textAnchor="middle">Execute &amp; validate</text>
                  <text className="diagram-meta" x="600" y="96" textAnchor="middle">CHECKS + TRACE</text>
                </g>
                <text className="diagram-meta" x="507" y="166" textAnchor="middle">IMPACT DETECTED: REPLAN / RECHECK</text>
                <g className={`svg-node ${activeNode === "state" ? "is-active" : ""}`} onMouseEnter={() => setHoveredNode("state")} onMouseLeave={() => setHoveredNode(null)} onClick={() => setLockedNode((p) => (p === "state" ? null : "state"))}>
                  <rect className="diagram-node" x="170" y="198" width="360" height="52" rx="8" />
                  <text className="diagram-label" x="350" y="220" textAnchor="middle">Persistent project state (proposed)</text>
                  <text className="diagram-meta" x="350" y="238" textAnchor="middle">FACTS • DEPENDENCIES • DECISIONS • VALIDATION</text>
                </g>
                <g className={`svg-node ${activeNode === "human" ? "is-active" : ""}`} onMouseEnter={() => setHoveredNode("human")} onMouseLeave={() => setHoveredNode(null)} onClick={() => setLockedNode((p) => (p === "human" ? null : "human"))}>
                  <rect className="diagram-node" x="560" y="198" width="120" height="52" rx="8" />
                  <text className="diagram-label" x="620" y="220" textAnchor="middle">Human review</text>
                  <text className="diagram-meta" x="620" y="238" textAnchor="middle">APPROVE / OVERRIDE</text>
                </g>
              </svg>
            </div>
            <figcaption className="mt-3 rounded-md border border-border bg-bg/75 px-3 py-2 text-xs leading-relaxed text-text-muted">
              {activeNode ? (<><strong className="mr-1.5 font-mono uppercase text-accent">{activeNode}</strong>{NODE_DESCRIPTIONS[activeNode]}</>) : "Figure 1 - Hover or click a node to inspect its proposed role. Conceptual only; no platform components are implemented in this repository."}
            </figcaption>
          </figure>
        </SheenCard>
      </div>
    </section>
  );
}
