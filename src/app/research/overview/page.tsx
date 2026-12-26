import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research Overview",
  description: "Visual research overview for Senet: project-state-aware adaptive orchestration, research questions, evidence targets, and PoC roadmap.",
  alternates: { canonical: "/research/overview/" },
};

const RQS = [
  { id: "RQ1", title: "Persistent project intelligence", text: "Does revision-aware evidence improve task execution compared with reconstructing context for each task?" },
  { id: "RQ2", title: "Selective replanning", text: "After a change, can affected work be reopened while justified independent work is preserved?" },
  { id: "RQ3", title: "Adaptive allocation", text: "Can project-aware agent/model selection improve resource efficiency at comparable correctness and reliability?" },
  { id: "RQ4", title: "Integrated evolution", text: "Do state, replanning, and allocation together improve sustained change across revisions?" },
];

const EVIDENCE = [
  { k: "State", v: "Which facts were reused, refreshed, or rejected at a new revision, with source and provenance." },
  { k: "Plan", v: "Which tasks were ready, blocked, or reopened, and why dependencies mattered." },
  { k: "Allocation", v: "Which agent/model pair was eligible, selected, overridden, or blocked by policy/resources." },
  { k: "Validation", v: "What passed, failed, was skipped, or remained unknown; and how that changed the next decision." },
];

export default function ResearchOverviewPage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-[1120px] px-5 py-14 md:py-20">
      <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">Research overview / visual summary</p>
      <h1 className="mb-5 text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.035em] text-text">Project-aware orchestration, <span className="text-accent">under change</span>.</h1>
      <p className="max-w-[72ch] text-[1.04rem] leading-relaxed text-text-muted">This page compresses the senet-demo research direction into a visual overview. It is not a paper, benchmark report, or proof of results. Platform capabilities and outcomes described here are proposed unless explicitly marked as repository evidence.</p>
      <div className="mt-6 flex flex-wrap gap-2" aria-label="Status">
        <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.04em] text-accent">Central idea: project-state-aware adaptive orchestration</span>
        <span className="rounded-full border border-border-strong bg-bg-subtle px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.04em] text-text-muted">Initial scope: existing repositories (Hypothesis B)</span>
        <span className="rounded-full border border-border-strong bg-bg-subtle px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.04em] text-text-muted">No experimental results yet</span>
      </div>

      <section className="mt-14 border-t border-border pt-10" aria-labelledby="q-title">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">Research questions</p>
        <h2 id="q-title" className="mb-6 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.025em] text-text">What Senet intends to test</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {RQS.map((r) => (
            <article key={r.id} className="rounded-xl border border-border bg-bg-elevated p-5">
              <span className="mb-2 inline-block font-mono text-[0.72rem] font-bold tracking-[0.06em] text-accent">{r.id}</span>
              <h3 className="mb-2 text-lg font-semibold text-text">{r.title}</h3>
              <p className="text-[0.93rem] leading-relaxed text-text-muted">{r.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-text-muted">Source: <a className="text-accent underline underline-offset-2 hover:text-text" href="https://github.com/Senet-code/senet-demo/blob/main/docs/02-requirements/research-requirements.md" rel="noopener noreferrer">research requirements (senet-demo)</a>.</p>
      </section>

      <section className="mt-14 border-t border-border pt-10" aria-labelledby="e-title">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">Evidence targets</p>
        <h2 id="e-title" className="mb-6 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.025em] text-text">What a proof of concept would need to show</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {EVIDENCE.map((e) => (
            <article key={e.k} className="rounded-xl border border-border bg-bg-elevated p-5">
              <span className="mb-2 block font-mono text-[0.72rem] font-bold uppercase tracking-[0.08em] text-accent">{e.k}</span>
              <p className="text-sm leading-relaxed text-text-muted">{e.v}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-bg-elevated p-5"><span className="block font-mono text-lg font-bold text-accent">RR1-RR8</span><p className="mt-1 text-sm text-text-muted">Evidence requirements defined in senet-demo (proposed acceptance conditions).</p></div>
          <div className="rounded-xl border border-border bg-bg-elevated p-5"><span className="block font-mono text-lg font-bold text-accent">PoC 01-07</span><p className="mt-1 text-sm text-text-muted">Incremental proof-of-concept gates before broad platform claims.</p></div>
          <div className="rounded-xl border border-border bg-bg-elevated p-5"><span className="block font-mono text-lg font-bold text-accent">0</span><p className="mt-1 text-sm text-text-muted">Implemented platform components or experimental results in this website repository.</p></div>
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-10" aria-labelledby="p-title">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">Proof-of-concept roadmap</p>
        <h2 id="p-title" className="mb-6 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.025em] text-text">Small gates before big claims</h2>
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-bg-elevated p-5"><div className="mb-3 flex items-center justify-between gap-2"><h3 className="font-semibold text-text">Foundation (can start in parallel)</h3><span className="rounded-full bg-bg-subtle px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-text-muted">Proposed</span></div><div className="flex flex-wrap gap-2">{["01 Repository intelligence","02 Agent execution","03 Hybrid model gateway"].map(x=><span key={x} className="rounded-md border border-border bg-bg-subtle px-3 py-2 text-sm text-text-muted">{x}</span>)}</div></div>
          <div className="rounded-xl border border-border bg-bg-elevated p-5"><div className="mb-3 flex items-center justify-between gap-2"><h3 className="font-semibold text-text">Stateful orchestration</h3><span className="rounded-full bg-bg-subtle px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-text-muted">Proposed</span></div><div className="flex flex-wrap gap-2">{["04 Persistent project state","05 Adaptive orchestration","06 Selective replanning"].map(x=><span key={x} className="rounded-md border border-border bg-bg-subtle px-3 py-2 text-sm text-text-muted">{x}</span>)}</div></div>
          <div className="rounded-xl border border-border bg-bg-elevated p-5"><div className="mb-3 flex items-center justify-between gap-2"><h3 className="font-semibold text-text">Comparable evaluation</h3><span className="rounded-full bg-bg-subtle px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-text-muted">Proposed</span></div><div className="flex flex-wrap gap-2"><span className="rounded-md border border-border bg-bg-subtle px-3 py-2 text-sm text-text-muted">07 Research evaluation harness</span></div></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://github.com/Senet-code/senet-demo/blob/main/docs/06-implementation/proof-of-concept-roadmap.md" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-md border border-border-strong px-5 py-2.5 text-sm font-semibold text-text hover:border-accent hover:bg-accent/10">PoC details (senet-demo)</a>
          <a href="https://github.com/Senet-code/senet-demo/blob/main/docs/01-project-overview/feasibility-analysis.md" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-md border border-border-strong px-5 py-2.5 text-sm font-semibold text-text hover:border-accent hover:bg-accent/10">Feasibility analysis</a>
          <a href="/" className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink hover:bg-[#72e2d4]">Back to overview</a>
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-10" aria-labelledby="l-title">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">Limits</p>
        <h2 id="l-title" className="mb-6 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.025em] text-text">What this page does not claim</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-border bg-bg-elevated p-5"><h3 className="mb-3 text-lg font-semibold text-text">Not claimed</h3><ul className="space-y-2 text-sm text-text-muted"><li>No implemented Senet platform/runtime in this repo</li><li>No benchmark wins, experiments, or published results</li><li>No verified provider routing/integration stack</li><li>No fabricated team profiles or metrics</li></ul></article>
          <article className="rounded-xl border border-border bg-bg-elevated p-5"><h3 className="mb-3 text-lg font-semibold text-text">Claimed carefully</h3><ul className="space-y-2 text-sm text-text-muted"><li>Documentation and visual overview exist</li><li>Research direction and PoC gates are documented</li><li>Architecture and stack are proposed/candidate only</li><li>Full technical detail lives in senet-demo</li></ul></article>
        </div>
      </section>
    </main>
  );
}
