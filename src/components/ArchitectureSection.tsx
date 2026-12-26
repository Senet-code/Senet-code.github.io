import { RevealOnScroll } from "./RevealOnScroll";
import { SheenCard } from "./SheenCard";

export function ArchitectureSection() {
  return (
    <section id="architecture" aria-labelledby="architecture-title" className="relative overflow-hidden border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <div className="relative mb-8">
          <span aria-hidden="true" className="pointer-events-none absolute -top-10 -left-2 select-none font-mono text-[5.5rem] font-bold leading-none text-text/[0.035]">04</span>
          <p className="relative mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">Architecture · Proposed</p>
          <h2 id="architecture-title" className="relative mb-4 text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-text">Four layers, with replaceable boundaries</h2>
          <p className="relative max-w-[68ch] text-[1.05rem] leading-relaxed text-text-muted">Simplified from senet-demo&apos;s proposed architecture. It separates decision-making from workflow runtime and execution integrations. Candidates are not commitments.</p>
        </div>
        <RevealOnScroll>
          <SheenCard as="div" className="rounded-xl border border-border bg-bg-elevated p-4 sm:p-6">
            <figure>
              <div className="overflow-x-auto">
                <svg viewBox="0 0 920 430" role="img" aria-labelledby="arch-diagram-title arch-diagram-desc" className="h-auto w-full min-w-[760px]">
                  <title id="arch-diagram-title">Proposed Senet layered architecture</title>
                  <desc id="arch-diagram-desc">Four proposed layers: interfaces, Senet intelligence, workflow runtime, and execution/integrations. Human governance applies across layers.</desc>
                  <defs><marker id="arch-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#56d4c4" /></marker></defs>
                  <rect className="diagram-band" x="16" y="16" width="888" height="78" rx="10" />
                  <text className="diagram-band-title" x="32" y="36">01 - PRESENTATION &amp; INTERFACES (PROPOSED)</text>
                  <rect className="diagram-node" x="36" y="48" width="250" height="34" rx="8" /><text className="diagram-label" x="161" y="70" textAnchor="middle">UI / API / CLI entry points</text>
                  <rect className="diagram-node diagram-node-accent" x="316" y="48" width="260" height="34" rx="8" /><text className="diagram-label" x="446" y="70" textAnchor="middle">Human review &amp; approvals</text>
                  <rect className="diagram-node" x="606" y="48" width="278" height="34" rx="8" /><text className="diagram-label" x="745" y="70" textAnchor="middle">Progress, rationale, evidence</text>

                  <rect className="diagram-band" x="16" y="108" width="888" height="92" rx="10" />
                  <text className="diagram-band-title" x="32" y="128">02 - SENET INTELLIGENCE (PROPOSED)</text>
                  <rect className="diagram-node" x="36" y="140" width="200" height="44" rx="8" /><text className="diagram-label" x="136" y="167" textAnchor="middle">Project state &amp; retrieval</text>
                  <rect className="diagram-node" x="252" y="140" width="200" height="44" rx="8" /><text className="diagram-label" x="352" y="167" textAnchor="middle">Planning &amp; dependencies</text>
                  <rect className="diagram-node" x="468" y="140" width="200" height="44" rx="8" /><text className="diagram-label" x="568" y="167" textAnchor="middle">Allocation &amp; replanning</text>
                  <rect className="diagram-node" x="684" y="140" width="200" height="44" rx="8" /><text className="diagram-label" x="784" y="167" textAnchor="middle">Validation policy</text>

                  <rect className="diagram-band" x="16" y="214" width="888" height="78" rx="10" />
                  <text className="diagram-band-title" x="32" y="234">03 - WORKFLOW RUNTIME (CANDIDATE)</text>
                  <rect className="diagram-node" x="36" y="246" width="260" height="34" rx="8" /><text className="diagram-label" x="166" y="268" textAnchor="middle">State / checkpoints / resume</text>
                  <rect className="diagram-node" x="326" y="246" width="260" height="34" rx="8" /><text className="diagram-label" x="456" y="268" textAnchor="middle">LangGraph (candidate)</text>
                  <rect className="diagram-node" x="616" y="246" width="268" height="34" rx="8" /><text className="diagram-label" x="750" y="268" textAnchor="middle">Policy owned by Senet</text>

                  <rect className="diagram-band" x="16" y="306" width="888" height="78" rx="10" />
                  <text className="diagram-band-title" x="32" y="326">04 - EXECUTION &amp; INTEGRATIONS (CANDIDATE)</text>
                  <rect className="diagram-node" x="36" y="338" width="190" height="34" rx="8" /><text className="diagram-label" x="131" y="360" textAnchor="middle">OpenHands adapter</text>
                  <rect className="diagram-node" x="246" y="338" width="170" height="34" rx="8" /><text className="diagram-label" x="331" y="360" textAnchor="middle">LiteLLM gateway</text>
                  <rect className="diagram-node" x="436" y="338" width="150" height="34" rx="8" /><text className="diagram-label" x="511" y="360" textAnchor="middle">Git / tools / sandbox</text>
                  <rect className="diagram-node" x="606" y="338" width="140" height="34" rx="8" /><text className="diagram-label" x="676" y="360" textAnchor="middle">Telemetry</text>
                  <rect className="diagram-node" x="766" y="338" width="118" height="34" rx="8" /><text className="diagram-label" x="825" y="360" textAnchor="middle">Credentials</text>

                  <path className="diagram-line diagram-dash" d="M446 94 V136" markerEnd="url(#arch-arrow)" />
                  <path className="diagram-line diagram-dash" d="M446 200 V242" markerEnd="url(#arch-arrow)" />
                  <path className="diagram-line diagram-dash" d="M446 292 V334" markerEnd="url(#arch-arrow)" />
                  <path className="flow-pulse" d="M446 94 V136" /><path className="flow-pulse" d="M446 200 V242" /><path className="flow-pulse" d="M446 292 V334" />
                  <text className="diagram-meta" x="468" y="411">Replaceable boundaries: state, runtime, executor, model access</text>
                </svg>
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-text-muted">Figure 2 - Proposed responsibility layers; component boundaries and technologies are open design questions. See <a href="https://github.com/Senet-code/senet-demo/blob/main/docs/03-architecture/proposed-architecture.md" rel="noopener noreferrer" className="text-accent underline underline-offset-2 hover:text-text">senet-demo architecture</a>.</figcaption>
            </figure>
          </SheenCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}
