import { RevealOnScroll } from "./RevealOnScroll";
import { SheenCard } from "./SheenCard";

const SCENARIO = [
  { n: "1", title: "Change happens", text: "A shared interface changes while tasks are in progress. Existing plans may still point at old callers, tests, or assumptions." },
  { n: "2", title: "Evidence goes stale", text: "Repeating every task wastes budget; reusing every result risks regressions. The real question is which evidence still holds." },
  { n: "3", title: "Decide what to keep", text: "A project-aware system would reopen affected work, preserve justified independent work, and expose uncertainty for human review." },
];

const CLUSTERS = [
  { label: "Understand", title: "Project intelligence", text: "Build revision-aware evidence about requirements, code relationships, and prior decisions.", items: ["Repository structure and dependencies", "Change-impact signals", "Provenance for facts/assumptions"] },
  { label: "Orchestrate", title: "Adaptive coordination", text: "Use project evidence to decide how work is split, assigned, and revised.", items: ["Dependency-aware decomposition", "Agent/model selection under constraints", "Selective replanning after change"] },
  { label: "Validate & govern", title: "Evidence-backed delivery", text: "Keep checks, traceability, and human approval connected to the same project state.", items: ["Automated validation outcomes", "Requirement-to-change traceability", "Human review at risk points"] },
];

const RQS = [
  { id: "RQ1", title: "Persistent project intelligence", text: "Can revision-aware evidence improve task execution over rebuilding context each time?" },
  { id: "RQ2", title: "Selective replanning", text: "Can affected work be reopened while justified independent work is preserved?" },
  { id: "RQ3", title: "Adaptive allocation", text: "Can project-aware agent/model choices improve resource efficiency at comparable correctness?" },
  { id: "RQ4", title: "Integrated evolution", text: "Do these mechanisms together improve sustained change across revisions?" },
];

const POC = [
  { phase: "Foundation", status: "Proposed PoCs", items: ["01 Repository intelligence", "02 Agent execution", "03 Hybrid model gateway"] },
  { phase: "Orchestration", status: "Proposed PoCs", items: ["04 Persistent project state", "05 Adaptive orchestration", "06 Selective replanning"] },
  { phase: "Evaluation", status: "Proposed PoC", items: ["07 Research evaluation harness"] },
];

function ChapterHeader({ index, eyebrow, titleId, title, lead }: { index: string; eyebrow: string; titleId: string; title: string; lead: React.ReactNode }) {
  return (
    <div className="relative mb-9">
      <span aria-hidden="true" className="pointer-events-none absolute -top-10 -left-2 select-none font-mono text-[5.5rem] font-bold leading-none text-text/[0.035]">{index}</span>
      <p className="relative mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">{eyebrow}</p>
      <h2 id={titleId} className="relative mb-4 text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-text">{title}</h2>
      <p className="relative max-w-[68ch] text-[1.05rem] leading-relaxed text-text-muted">{lead}</p>
    </div>
  );
}

export function ProblemSection() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="relative overflow-hidden border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader index="01" eyebrow="The Problem" titleId="problem-title" title="A small change can invalidate yesterday's plan" lead="AI-assisted development gets harder when repositories keep evolving. Senet's initial focus is where project evidence, task plans, and validation results drift apart." />
        <div className="grid gap-4 md:grid-cols-3">
          {SCENARIO.map((item, idx) => (
            <RevealOnScroll key={item.title} delayMs={idx * 60}>
              <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
                <span className="mb-3 inline-flex h-7 w-7 items-center justify-center rounded-full border border-accent/45 font-mono text-[0.72rem] font-bold text-accent">{item.n}</span>
                <h3 className="mb-2 text-lg font-semibold text-text">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-text-muted">{item.text}</p>
              </SheenCard>
            </RevealOnScroll>
          ))}
        </div>
        <p className="mt-5 text-sm text-text-muted">Scenario adapted from <a href="https://github.com/Senet-code/senet-demo/blob/main/docs/01-project-overview/product-positioning.md" rel="noopener noreferrer" className="text-accent underline underline-offset-2 hover:text-text">senet-demo product positioning</a> (proposed).</p>
      </div>
    </section>
  );
}

export function SolutionSection() {
  return (
    <section id="solution" aria-labelledby="solution-title" className="relative overflow-hidden border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader index="02" eyebrow="Proposed Direction" titleId="solution-title" title="An overview of the platform Senet aims to build" lead="Near-term (Hypothesis B): a project-aware adaptive engineering platform. Long-term (Hypothesis A): extend the same foundation toward a fuller agentic software factory." />
        <div className="grid gap-4 md:grid-cols-3">
          {CLUSTERS.map((item, idx) => (
            <RevealOnScroll key={item.title} delayMs={idx * 70}>
              <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
                <p className="mb-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-accent">{item.label}</p>
                <h3 className="mb-2 text-lg font-semibold text-text">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-text-muted">{item.text}</p>
                <ul className="mt-3 space-y-2 text-[0.9rem] text-text-muted">
                  {item.items.map((it) => <li key={it} className="flex gap-2"><span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" /><span>{it}</span></li>)}
                </ul>
              </SheenCard>
            </RevealOnScroll>
          ))}
        </div>
        <p className="surface-card mt-6 rounded-lg border border-border bg-bg-elevated px-4 py-3 text-sm leading-relaxed text-text-muted">
          <strong className="font-semibold text-text">What exists today:</strong> this overview site and research/architecture docs. Full technical detail lives in <a href="https://github.com/Senet-code/senet-demo" rel="noopener noreferrer" className="text-accent underline underline-offset-2 hover:text-text">senet-demo</a>. No Senet runtime, orchestration engine, model routing, or agent execution is implemented in this repository.
        </p>
      </div>
    </section>
  );
}

export function TechStackSection() {
  return (
    <section id="technology" aria-labelledby="tech-title" className="relative overflow-hidden border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader index="05" eyebrow="Stack / Honest Status" titleId="tech-title" title="Verified here, candidate in senet-demo" lead="This repository is a static overview site. The platform stack below is a candidate direction, not a verified implementation." />
        <div className="grid gap-4 md:grid-cols-2">
          <RevealOnScroll>
            <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
              <span className="mb-3 inline-block rounded-full bg-accent/12 px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-accent">Verified in this repo</span>
              <h3 className="mb-3 text-lg font-semibold text-text">Overview site</h3>
              <ul className="space-y-1.5 text-[0.95rem] text-text-muted"><li>Next.js (App Router, static export)</li><li>React &amp; TypeScript</li><li>Tailwind CSS v4</li><li>GitHub Pages workflow (configured)</li><li>No runtime backend</li></ul>
              <p className="mt-4 text-sm text-text-muted">Built to static files in <code className="font-mono text-text">out/</code>. GitHub deployment verification is still pending.</p>
            </SheenCard>
          </RevealOnScroll>
          <RevealOnScroll delayMs={80}>
            <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
              <span className="mb-3 inline-block rounded-full bg-bg-subtle px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-text-muted">Candidate / proposed</span>
              <h3 className="mb-3 text-lg font-semibold text-text">Platform direction (senet-demo)</h3>
              <ul className="space-y-1.5 text-[0.95rem] text-text-muted"><li>LangGraph — candidate workflow runtime</li><li>OpenHands SDK — candidate execution adapter</li><li>LiteLLM — candidate model access layer</li><li>Local + cloud models — proposed</li><li>MCP/tools — investigation only</li></ul>
              <p className="mt-4 text-sm text-text-muted">See the <a href="https://github.com/Senet-code/senet-demo/blob/main/docs/03-architecture/technology-assessment.md" rel="noopener noreferrer" className="text-accent underline underline-offset-2 hover:text-text">technology assessment</a>.</p>
            </SheenCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

export function ResearchSection() {
  return (
    <section id="research" aria-labelledby="research-title" className="relative overflow-hidden border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader index="06" eyebrow="Research & Proofs of Concept" titleId="research-title" title="Research direction, made inspectable" lead="Senet-demo frames the work as research questions and proof-of-concept gates. No experiments, benchmarks, or published results are claimed here." />
        <div className="grid gap-4 md:grid-cols-2">
          {RQS.map((item, idx) => (
            <RevealOnScroll key={item.id} delayMs={idx * 60}>
              <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-5 transition-colors hover:border-border-strong">
                <span className="mb-2 inline-block font-mono text-[0.72rem] font-bold tracking-[0.06em] text-accent">{item.id}</span>
                <h3 className="mb-2 text-lg font-semibold text-text">{item.title}</h3>
                <p className="text-[0.93rem] leading-relaxed text-text-muted">{item.text}</p>
              </SheenCard>
            </RevealOnScroll>
          ))}
        </div>
        <div className="mt-6 grid gap-4">
          {POC.map((p, idx) => (
            <RevealOnScroll key={p.phase} delayMs={idx * 60}>
              <SheenCard className="rounded-xl border border-border bg-bg-elevated p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-text">{p.phase}</h3>
                  <span className="rounded-full bg-bg-subtle px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-text-muted">{p.status}</span>
                </div>
                <div className="flex flex-wrap gap-2">{p.items.map((it) => <span key={it} className="rounded-md border border-border bg-bg-subtle px-3 py-2 text-sm text-text-muted">{it}</span>)}</div>
              </SheenCard>
            </RevealOnScroll>
          ))}
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          <a href="/research/overview/" className="rounded-xl border border-border bg-bg-elevated p-5 transition-colors hover:border-border-strong"><h3 className="mb-2 text-base font-semibold text-text">Research overview (visual)</h3><p className="text-sm text-text-muted">Compact on-site page: questions, evidence targets, and PoC flow.</p><div className="mt-3 font-mono text-xs text-accent">On this site →</div></a>
          <a href="https://github.com/Senet-code/senet-demo/blob/main/docs/01-project-overview/research-gap-analysis.md" rel="noopener noreferrer" className="rounded-xl border border-border bg-bg-elevated p-5 transition-colors hover:border-border-strong"><h3 className="mb-2 text-base font-semibold text-text">Research gap analysis</h3><p className="text-sm text-text-muted">Candidate gaps and contribution framing.</p><div className="mt-3 font-mono text-xs text-accent">senet-demo →</div></a>
          <a href="https://github.com/Senet-code/senet-demo/blob/main/docs/06-implementation/proof-of-concept-roadmap.md" rel="noopener noreferrer" className="rounded-xl border border-border bg-bg-elevated p-5 transition-colors hover:border-border-strong"><h3 className="mb-2 text-base font-semibold text-text">PoC roadmap</h3><p className="text-sm text-text-muted">Objectives, risks, and evidence gates.</p><div className="mt-3 font-mono text-xs text-accent">senet-demo →</div></a>
        </div>
      </div>
    </section>
  );
}

export function RoadmapSection() {
  return (
    <section id="roadmap" aria-labelledby="roadmap-title" className="relative overflow-hidden border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader index="07" eyebrow="Roadmap" titleId="roadmap-title" title="From overview to evidence" lead={<>Statuses separate verified work from proposed research. See the <a href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/planning/roadmap.md" rel="noopener noreferrer" className="text-accent underline underline-offset-2 hover:text-text">roadmap</a> and <a href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/planning/known-limitations.md" rel="noopener noreferrer" className="text-accent underline underline-offset-2 hover:text-text">known limitations</a>.</>} />
        <div className="grid gap-4 md:grid-cols-3">
          <RevealOnScroll><SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6"><h3 className="mb-4 flex items-center justify-between text-lg font-semibold text-text">Now <span className="rounded-full bg-accent/12 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-accent">Verified</span></h3><ul className="space-y-2 text-[0.95rem] text-text-muted"><li>Static overview site and docs in this repo</li><li>Research/architecture direction in senet-demo</li><li>Evidence-first, no-fabrication governance</li></ul></SheenCard></RevealOnScroll>
          <RevealOnScroll delayMs={70}><SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6"><h3 className="mb-4 flex items-center justify-between text-lg font-semibold text-text">Next <span className="rounded-full bg-info/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-info">Planned</span></h3><ul className="space-y-2 text-[0.95rem] text-text-muted"><li>Verify GitHub Pages deployment on GitHub</li><li>Foundation PoCs (01–03)</li><li>Measure resources/feasibility before claims</li></ul></SheenCard></RevealOnScroll>
          <RevealOnScroll delayMs={140}><SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6"><h3 className="mb-4 flex items-center justify-between text-lg font-semibold text-text">Later <span className="rounded-full bg-bg-subtle px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-text-muted">Proposed</span></h3><ul className="space-y-2 text-[0.95rem] text-text-muted"><li>State/orchestration/replanning PoCs (04–06)</li><li>Evaluation harness and controlled comparisons (07)</li><li>Long-term SDLC factory vision (deferred)</li></ul></SheenCard></RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section id="team" aria-labelledby="team-title" className="relative overflow-hidden border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader index="08" eyebrow="Open Project" titleId="team-title" title="Built in public, with evidence" lead={<>Senet is developed under the <a href="https://github.com/Senet-code" rel="noopener noreferrer" className="text-accent underline underline-offset-2 hover:text-text">Senet-code</a> organization. This overview stays small; technical depth lives in senet-demo.</>} />
        <RevealOnScroll><SheenCard className="rounded-xl border border-border bg-bg-elevated p-6"><h3 className="mb-2 text-lg font-semibold text-text">Contributors</h3><p className="text-[0.95rem] leading-relaxed text-text-muted">No public team roster is published in this repository. Contributor information will only be added when provided/verified. See the <a href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/development/contribution-guide.md" rel="noopener noreferrer" className="text-accent underline underline-offset-2 hover:text-text">contribution guide</a>.</p></SheenCard></RevealOnScroll>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section id="call-to-action" aria-labelledby="cta-title" className="border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <RevealOnScroll>
          <SheenCard as="div" className="flex flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">Go deeper</p>
              <h2 id="cta-title" className="mb-2 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.025em] text-text">Overview here. Full docs in senet-demo.</h2>
              <p className="max-w-[52ch] text-[0.98rem] text-text-muted">Use this site for the big picture, then follow the evidence and design details in the documentation repository.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://github.com/Senet-code/senet-demo" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-[0.94rem] font-semibold text-accent-ink transition-colors hover:bg-[#72e2d4]"><span>Open senet-demo docs</span><span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span></a>
              <a href="https://github.com/Senet-code/Senet-code.github.io" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong px-5 py-2.5 text-[0.94rem] font-semibold text-text transition-colors hover:border-accent hover:bg-accent/10">Website repo</a>
              <a href="/research/overview/" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong px-5 py-2.5 text-[0.94rem] font-semibold text-text transition-colors hover:border-accent hover:bg-accent/10">Research overview</a>
            </div>
          </SheenCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}
