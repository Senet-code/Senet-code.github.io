"use client";

import { useEffect, useRef, useState } from "react";
import { SheenCard } from "./SheenCard";

const WORKFLOW_STEPS = [
  {
    title: "Idea and requirements",
    text: "Translate a natural-language idea into structured, reviewable requirements.",
  },
  {
    title: "Planning and decomposition",
    text: "Break requirements into manageable tasks with clear boundaries and dependencies.",
  },
  {
    title: "Agent orchestration",
    text: "Coordinate specialized agents and choose suitable models and tools for each task.",
  },
  {
    title: "Implementation",
    text: "Produce changes against the task specification while drawing on maintained project context.",
  },
  {
    title: "Validation and review",
    text: "Check implementation changes against the high-level requirements and codebase knowledge.",
  },
  {
    title: "Human feedback and iteration",
    text: "Review outcomes, provide corrections, and refine requirements, plans, or code as needed.",
  },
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
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative overflow-hidden border-t border-border py-16 md:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1120px] gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -left-2 select-none font-mono text-[5.5rem] font-bold leading-none text-text/[0.035]"
          >
            03
          </span>
          <p className="relative mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
            How It Works · Proposed
          </p>
          <h2
            id="how-title"
            className="relative mb-4 text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-text"
          >
            Six stages from idea to reviewed change
          </h2>
          <p className="relative max-w-[46ch] text-[1.02rem] leading-relaxed text-text-muted">
            This sequence describes the intended Senet lifecycle. Stage interfaces and
            automation levels are still being designed.
          </p>
        </div>

        <div ref={wrapRef} className="relative pl-8">
          <div className="absolute top-2 bottom-2 left-2.5 w-px bg-border" aria-hidden="true">
            <div
              className="w-full bg-accent transition-[height] duration-150 ease-linear"
              style={{ height: `${progress * 100}%` }}
            />
          </div>
          <ol className="space-y-4">
            {WORKFLOW_STEPS.map((step, index) => {
              const stepThreshold = index / WORKFLOW_STEPS.length;
              const active = progress >= stepThreshold;
              return (
                <SheenCard
                  key={step.title}
                  as="li"
                  className={`rounded-xl border bg-bg-elevated p-6 transition-colors ${
                    active ? "border-border-strong" : "border-border"
                  }`}
                >
                  <span
                    className={`mb-2 inline-block font-mono text-xs font-semibold transition-colors ${
                      active ? "text-accent" : "text-text-muted"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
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
