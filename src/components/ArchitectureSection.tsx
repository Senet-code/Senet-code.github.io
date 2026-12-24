import { RevealOnScroll } from "./RevealOnScroll";
import { SheenCard } from "./SheenCard";

export function ArchitectureSection() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-title"
      className="relative overflow-hidden border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <div className="relative mb-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -left-2 select-none font-mono text-[5.5rem] font-bold leading-none text-text/[0.035]"
          >
            04
          </span>
          <p className="relative mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
            Architecture · Proposed
          </p>
          <h2
            id="architecture-title"
            className="relative mb-4 text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-text"
          >
            Layers for coordination, execution, and context
          </h2>
          <p className="relative max-w-[68ch] text-[1.05rem] leading-relaxed text-text-muted">
            The diagram below organizes Senet&apos;s proposed responsibilities into layers.
            Every box is a proposed concept; no components or interfaces have been
            implemented.
          </p>
        </div>

        <RevealOnScroll>
          <SheenCard
            as="div"
            className="rounded-xl border border-border bg-bg-elevated p-4 sm:p-6"
          >
            <figure>
              <div className="overflow-x-auto">
                <svg
                  viewBox="0 0 920 400"
                  role="img"
                  aria-labelledby="arch-diagram-title arch-diagram-desc"
                  className="h-auto w-full min-w-[700px]"
                >
                  <title id="arch-diagram-title">Proposed Senet layered architecture</title>
                  <desc id="arch-diagram-desc">
                    Three proposed layers: human oversight and requirements; orchestration
                    with planning, model and tool selection, and context management;
                    execution and validation with specialized agents, implementation
                    changes, and requirement-aligned review. A shared project context and
                    codebase knowledge support layer sits underneath. All components are
                    proposed and unimplemented.
                  </desc>
                  <defs>
                    <marker
                      id="arch-arrow"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M0 1 L9 5 L0 9 z" fill="#56d4c4" />
                    </marker>
                  </defs>

                  <rect className="diagram-band" x="16" y="16" width="888" height="94" rx="10" />
                  <text className="diagram-band-title" x="32" y="36">
                    01 · HUMAN OVERSIGHT &amp; REQUIREMENTS
                  </text>
                  <rect className="diagram-node" x="36" y="48" width="210" height="46" rx="8" />
                  <text className="diagram-label" x="141" y="76" textAnchor="middle">
                    Natural-language idea
                  </text>
                  <rect
                    className="diagram-node diagram-node-accent"
                    x="280"
                    y="48"
                    width="230"
                    height="46"
                    rx="8"
                  />
                  <text className="diagram-label" x="395" y="76" textAnchor="middle">
                    Structured requirements
                  </text>
                  <rect className="diagram-node" x="544" y="48" width="340" height="46" rx="8" />
                  <text className="diagram-label" x="714" y="76" textAnchor="middle">
                    Human review &amp; feedback gates
                  </text>
                  <path
                    className="diagram-line-accent"
                    d="M246 71 H276"
                    markerEnd="url(#arch-arrow)"
                  />
                  <path className="flow-pulse" d="M246 71 H276" />

                  <rect className="diagram-band" x="16" y="126" width="888" height="94" rx="10" />
                  <text className="diagram-band-title" x="32" y="146">
                    02 · ORCHESTRATION (PROPOSED)
                  </text>
                  <rect className="diagram-node" x="36" y="158" width="260" height="46" rx="8" />
                  <text className="diagram-label" x="166" y="186" textAnchor="middle">
                    Planning &amp; decomposition
                  </text>
                  <rect className="diagram-node" x="322" y="158" width="260" height="46" rx="8" />
                  <text className="diagram-label" x="452" y="186" textAnchor="middle">
                    Model &amp; tool selection
                  </text>
                  <rect className="diagram-node" x="608" y="158" width="276" height="46" rx="8" />
                  <text className="diagram-label" x="746" y="186" textAnchor="middle">
                    Context management
                  </text>

                  <rect className="diagram-band" x="16" y="236" width="888" height="94" rx="10" />
                  <text className="diagram-band-title" x="32" y="256">
                    03 · EXECUTION &amp; VALIDATION (PROPOSED)
                  </text>
                  <rect className="diagram-node" x="36" y="268" width="260" height="46" rx="8" />
                  <text className="diagram-label" x="166" y="296" textAnchor="middle">
                    Specialized agents
                  </text>
                  <rect className="diagram-node" x="322" y="268" width="260" height="46" rx="8" />
                  <text className="diagram-label" x="452" y="296" textAnchor="middle">
                    Implementation changes
                  </text>
                  <rect className="diagram-node" x="608" y="268" width="276" height="46" rx="8" />
                  <text className="diagram-label" x="746" y="296" textAnchor="middle">
                    Requirement-aligned review
                  </text>

                  <path
                    className="diagram-line diagram-dash"
                    d="M166 110 V154"
                    markerEnd="url(#arch-arrow)"
                  />
                  <path
                    className="diagram-line diagram-dash"
                    d="M452 110 V154"
                    markerEnd="url(#arch-arrow)"
                  />
                  <path
                    className="diagram-line diagram-dash"
                    d="M166 204 V264"
                    markerEnd="url(#arch-arrow)"
                  />
                  <path
                    className="diagram-line diagram-dash"
                    d="M452 204 V264"
                    markerEnd="url(#arch-arrow)"
                  />
                  <path
                    className="diagram-line diagram-dash"
                    d="M746 204 V264"
                    markerEnd="url(#arch-arrow)"
                  />

                  <path className="flow-pulse" d="M166 110 V154" />
                  <path className="flow-pulse" d="M452 110 V154" />
                  <path className="flow-pulse" d="M166 204 V264" />
                  <path className="flow-pulse" d="M452 204 V264" />
                  <path className="flow-pulse" d="M746 204 V264" />

                  <rect className="diagram-node" x="16" y="346" width="888" height="42" rx="8" />
                  <text className="diagram-label" x="460" y="372" textAnchor="middle">
                    Shared project context &amp; codebase knowledge (proposed support layer)
                  </text>
                </svg>
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-text-muted">
                Figure 2 — Proposed responsibility layers; component boundaries and
                technologies are open design questions. See{" "}
                <a
                  href="https://github.com/Senet-code/Senet-code.github.io/tree/main/docs/architecture"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-2 hover:text-text"
                >
                  architecture documentation
                </a>
                .
              </figcaption>
            </figure>
          </SheenCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}
