"use client";

import type { PointerEvent, ReactNode } from "react";

interface SheenCardProps {
  children: ReactNode;
  className?: string;
  as?: "article" | "div" | "li";
}

export function SheenCard({
  children,
  className = "",
  as: Tag = "article",
}: SheenCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <Tag
      onPointerMove={handlePointerMove}
      className={`surface-card sheen-card ${className}`}
    >
      {children}
    </Tag>
  );
}
