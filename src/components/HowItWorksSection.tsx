"use client";

import { useEffect, useRef, useState } from "react";
import { SheenCard } from "./SheenCard";

const WORKFLOW_STEPS = [
  { title: "Capture the change", text: "Start from a requirement, issue, or code change tied to a specific repository revision." },
  { title: "Gather project evidence", text: "Inspect relevant files, dependencies, prior decisions, and available validation commands." },
  { title: "Plan and assign", text: "Decompose work, pick eligible agent/model/tool options, and record why choices were made." },
  { title: "Execute in bounded steps", text: "Run tasks against pinned context with explicit permissions and observable outcomes." },
  { title: "Validate and trace", text: "Connect results back to requirements and checks: passed, failed, skipped, or unknown." },
  { title: "Replan or review", text: "If impact is detected, reopen affected work, preserve justified results, and escalate uncertainty to humans." },
];

export function HowItWorksSection() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const pct = Math.max(0, Math.min(1, (viewMid - rect.top) / rect.height));
      setProgress(pct);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative overflow-hidden border-t border-border py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-[1120px] gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <span aria-hidden="true" className="pointer-events-none absolute -top-10 -left-2 select-none font-mono text-[5.5rem] font-bold leading-none text-text/[0.035]">03</span>
          <p className="relative mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">How It Works · Proposed</p>
          <h2 id="how-title" className="relative mb-4 text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-text">A change-aware lifecycle, not a single prompt</h2>
          <p className="relative max-w-[46ch] text-[1.02rem] leading-relaxed text-text-muted">The intended flow keeps project evidence in the loop. When evidence changes, Senet would decide what to keep, what to rerun, and what needs review.</p>
        </div>
        <div ref={wrapRef} className="relative pl-8">
          <div className="absolute top-2 bottom-2 left-2.5 w-px bg-border" aria-hidden="true">
            <div className="w-full bg-accent transition-[height] duration-150 ease-linear" style={{ height: `${progress * 100}%` }} />
          </div>
          <ol className="space-y-4">
            {WORKFLOW_STEPS.map((step, index) => {
              const active = progress >= index / WORKFLOW_STEPS.length;
              return (
                <SheenCard key={step.title} as="li" className={`rounded-xl border bg-bg-elevated p-6 transition-colors ${active ? "border-border-strong" : "border-border"}`}>
                  <span className={`mb-2 inline-block font-mono text-xs font-semibold transition-colors ${active ? "text-accent" : "text-text-muted"}`}>{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mb-1.5 text-lg font-semibold text-text">{step.title}</h3>
                  <p className="text-[0.95rem] leading-relaxed text-text-muted">{step.text}</p>
                </SheenCard>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
