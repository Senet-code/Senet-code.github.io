import { RevealOnScroll } from "./RevealOnScroll";
import { SheenCard } from "./SheenCard";

const PROBLEMS = [
  {
    title: "Fragmented workflows",
    text: "Requirements, planning, coding, and review often happen in disconnected tools with no shared structure linking one stage to the next.",
  },
  {
    title: "Context loss",
    text: "Decisions, constraints, and codebase knowledge are dropped between stages, forcing repeated explanation and causing drift from the original intent.",
  },
  {
    title: "Unreliable implementations",
    text: "Generated changes can diverge from high-level requirements when there is no systematic check connecting implementation back to the specification.",
  },
  {
    title: "Inefficient model and tool selection",
    text: "Using the same model or tool for every task wastes resources and mismatches capability with the complexity of the work.",
  },
];

const SOLUTIONS = [
  {
    title: "Structure before execution",
    text: "Convert natural-language ideas into explicit requirements and tractable tasks before any implementation begins.",
  },
  {
    title: "Coordinated specialization",
    text: "Assign tasks to appropriate specialized agents and select models and tools according to the task at hand.",
  },
  {
    title: "Oversight at every gate",
    text: "Validate changes against requirements and project context, with human feedback feeding back into the plan.",
  },
];

const RESEARCH_TOPICS = [
  {
    title: "Context continuity",
    text: "How should requirements, decisions, and codebase knowledge be represented and carried across lifecycle stages?",
  },
  {
    title: "Requirement-aligned verification",
    text: "How can generated changes be checked meaningfully against high-level requirements and human intent?",
  },
  {
    title: "Adaptive resource use",
    text: "How should models and tools be selected per task while balancing quality, latency, and consumption?",
  },
];

function ChapterHeader({
  index,
  eyebrow,
  titleId,
  title,
  lead,
}: {
  index: string;
  eyebrow: string;
  titleId: string;
  title: string;
  lead: React.ReactNode;
}) {
  return (
    <div className="relative mb-9">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-2 select-none font-mono text-[5.5rem] font-bold leading-none text-text/[0.035]"
      >
        {index}
      </span>
      <p className="relative mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="relative mb-4 text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-text"
      >
        {title}
      </h2>
      <p className="relative max-w-[68ch] text-[1.05rem] leading-relaxed text-text-muted">
        {lead}
      </p>
    </div>
  );
}

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="relative overflow-hidden border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader
          index="01"
          eyebrow="The Problem"
          titleId="problem-title"
          title="AI-assisted development loses the thread"
          lead="Senet is motivated by four recurring failure modes when AI tools are applied across a full software lifecycle rather than a single prompt."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {PROBLEMS.map((item, idx) => (
            <RevealOnScroll key={item.title} delayMs={idx * 60}>
              <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
                <h3 className="mb-2 text-lg font-semibold text-text">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-text-muted">{item.text}</p>
              </SheenCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SolutionSection() {
  return (
    <section
      id="solution"
      aria-labelledby="solution-title"
      className="relative overflow-hidden border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader
          index="02"
          eyebrow="Our Solution · Proposed"
          titleId="solution-title"
          title="A structured, human-in-the-loop workflow"
          lead="Senet proposes a hybrid approach: agents handle structured, decomposable work while humans set requirements, review decisions, and steer iteration."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {SOLUTIONS.map((item, idx) => (
            <RevealOnScroll key={item.title} delayMs={idx * 70}>
              <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
                <h3 className="mb-2 text-lg font-semibold text-text">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-text-muted">{item.text}</p>
              </SheenCard>
            </RevealOnScroll>
          ))}
        </div>
        <p className="surface-card mt-6 rounded-lg border border-border bg-bg-elevated px-4 py-3 text-sm leading-relaxed text-text-muted">
          <strong className="font-semibold text-text">What exists today:</strong>{" "}
          documentation, this landing page, and an early architecture direction. The
          workflow above is a design objective; see the{" "}
          <a
            href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/planning/roadmap.md"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-2 hover:text-text"
          >
            roadmap
          </a>{" "}
          and{" "}
          <a
            href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/architecture/overview.md"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-2 hover:text-text"
          >
            architecture overview
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export function TechStackSection() {
  return (
    <section
      id="technology"
      aria-labelledby="tech-title"
      className="relative overflow-hidden border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader
          index="05"
          eyebrow="Technology Stack"
          titleId="tech-title"
          title="What is verified, and what is still open"
          lead="Only the static site stack can be verified from this repository. Platform technologies will be recorded once architectural decisions are made."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <RevealOnScroll>
            <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
              <span className="mb-3 inline-block rounded-full bg-accent/12 px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-accent">
                Verified in repository
              </span>
              <h3 className="mb-3 text-lg font-semibold text-text">Documentation site</h3>
              <ul className="space-y-1.5 text-[0.95rem] text-text-muted">
                <li>Next.js (App Router, static export)</li>
                <li>React &amp; TypeScript</li>
                <li>Tailwind CSS v4</li>
                <li>GitHub Pages</li>
                <li>GitHub Actions (static build &amp; deploy)</li>
              </ul>
              <p className="mt-4 text-sm text-text-muted">
                Built into static HTML/CSS/JS under{" "}
                <code className="font-mono text-text">out/</code> via{" "}
                <code className="font-mono text-text">npm run build</code>.
              </p>
            </SheenCard>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
              <span className="mb-3 inline-block rounded-full bg-bg-subtle px-3 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-text-muted">
                Proposed / not selected
              </span>
              <h3 className="mb-3 text-lg font-semibold text-text">Platform components</h3>
              <ul className="space-y-1.5 text-[0.95rem] text-text-muted">
                <li>Agent runtime — TODO</li>
                <li>Model providers — TODO</li>
                <li>Context storage — TODO</li>
                <li>APIs &amp; tool interfaces — TODO</li>
              </ul>
              <p className="mt-4 text-sm text-text-muted">
                Selections will be documented as{" "}
                <a
                  href="https://github.com/Senet-code/Senet-code.github.io/tree/main/docs/decisions"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-2 hover:text-text"
                >
                  architecture decision records
                </a>
                .
              </p>
            </SheenCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

export function ResearchSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-title"
      className="relative overflow-hidden border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader
          index="06"
          eyebrow="Research & Innovation"
          titleId="research-title"
          title="Engineering questions behind Senet"
          lead="Senet's direction raises open questions in agentic software engineering. No experiments, benchmarks, or published findings exist yet."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {RESEARCH_TOPICS.map((item, idx) => (
            <RevealOnScroll key={item.title} delayMs={idx * 70}>
              <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
                <h3 className="mb-2 text-lg font-semibold text-text">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-text-muted">{item.text}</p>
              </SheenCard>
            </RevealOnScroll>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/research/research-overview.md"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong px-5 py-2.5 text-[0.94rem] font-semibold text-text transition-colors hover:border-accent hover:bg-accent/10"
          >
            Research Overview
          </a>
          <a
            href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/research/related-work.md"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong px-5 py-2.5 text-[0.94rem] font-semibold text-text transition-colors hover:border-accent hover:bg-accent/10"
          >
            Related Work
          </a>
        </div>
      </div>
    </section>
  );
}

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-title"
      className="relative overflow-hidden border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader
          index="07"
          eyebrow="Roadmap"
          titleId="roadmap-title"
          title="Current milestones"
          lead={
            <>
              Statuses reflect what is verifiable in this repository. See the{" "}
              <a
                href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/planning/roadmap.md"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2 hover:text-text"
              >
                full roadmap
              </a>{" "}
              and{" "}
              <a
                href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/planning/known-limitations.md"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2 hover:text-text"
              >
                known limitations
              </a>
              .
            </>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          <RevealOnScroll>
            <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
              <h3 className="mb-4 flex items-center justify-between text-lg font-semibold text-text">
                Completed
                <span className="rounded-full bg-accent/12 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-accent">
                  Done
                </span>
              </h3>
              <ul className="space-y-2 text-[0.95rem] text-text-muted">
                <li>Repository initialization and MIT license</li>
                <li>Root README and documentation structure</li>
                <li>Responsive landing page migrated to Next.js &amp; Tailwind</li>
              </ul>
            </SheenCard>
          </RevealOnScroll>

          <RevealOnScroll delayMs={70}>
            <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
              <h3 className="mb-4 flex items-center justify-between text-lg font-semibold text-text">
                In progress
                <span className="rounded-full bg-info/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-info">
                  Active
                </span>
              </h3>
              <ul className="space-y-2 text-[0.95rem] text-text-muted">
                <li>GitHub Pages static export workflow</li>
                <li>Deployment verification on GitHub</li>
              </ul>
            </SheenCard>
          </RevealOnScroll>

          <RevealOnScroll delayMs={140}>
            <SheenCard className="h-full rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
              <h3 className="mb-4 flex items-center justify-between text-lg font-semibold text-text">
                Planned
                <span className="rounded-full bg-bg-subtle px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-text-muted">
                  Next
                </span>
              </h3>
              <ul className="space-y-2 text-[0.95rem] text-text-muted">
                <li>Architecture decision records</li>
                <li>Platform prototype and workflow implementation</li>
                <li>Research documentation grounded in experiments</li>
              </ul>
            </SheenCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="relative overflow-hidden border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <ChapterHeader
          index="08"
          eyebrow="Team"
          titleId="team-title"
          title="Maintained in the open"
          lead={
            <>
              Senet is developed under the{" "}
              <a
                href="https://github.com/Senet-code"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2 hover:text-text"
              >
                Senet-code
              </a>{" "}
              GitHub organization.
            </>
          }
        />
        <RevealOnScroll>
          <SheenCard className="rounded-xl border border-border bg-bg-elevated p-6 transition-colors hover:border-border-strong">
            <h3 className="mb-2 text-lg font-semibold text-text">Contributor profiles — TODO</h3>
            <p className="text-[0.95rem] leading-relaxed text-text-muted">
              No public team roster or individual profiles have been published yet. This
              section is a maintained placeholder and will be updated when contributor
              information is provided. See the{" "}
              <a
                href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/development/contribution-guide.md"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2 hover:text-text"
              >
                contribution guide
              </a>{" "}
              to get involved.
            </p>
          </SheenCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section
      id="call-to-action"
      aria-labelledby="cta-title"
      className="border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <RevealOnScroll>
          <SheenCard
            as="div"
            className="flex flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <div>
              <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                Get Involved
              </p>
              <h2
                id="cta-title"
                className="mb-2 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.025em] text-text"
              >
                Follow Senet&apos;s development
              </h2>
              <p className="max-w-[52ch] text-[0.98rem] text-text-muted">
                Explore the repository, read the documentation, or track progress through the
                iteration log.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/Senet-code/Senet-code.github.io"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-[0.94rem] font-semibold text-accent-ink transition-colors hover:bg-[#72e2d4]"
              >
                <span>GitHub Repository</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="https://github.com/Senet-code/Senet-code.github.io/tree/main/docs"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong px-5 py-2.5 text-[0.94rem] font-semibold text-text transition-colors hover:border-accent hover:bg-accent/10"
              >
                Documentation
              </a>
              <a
                href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/development/iteration-log.md"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong px-5 py-2.5 text-[0.94rem] font-semibold text-text transition-colors hover:border-accent hover:bg-accent/10"
              >
                Project Updates
              </a>
            </div>
          </SheenCard>
        </RevealOnScroll>
      </div>
    </section>
  );
}
