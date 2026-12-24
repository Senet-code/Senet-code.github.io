"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#problem", label: "Problem" },
  { href: "#solution", label: "Solution" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#architecture", label: "Architecture" },
  { href: "#roadmap", label: "Roadmap" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onMediaChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onMediaChange);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-border bg-bg/88 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1120px] items-center justify-between gap-6 px-5">
        <a
          href="#top"
          aria-label="Senet home"
          className="inline-flex items-center gap-2.5 whitespace-nowrap text-[1.05rem] font-bold tracking-tight text-text transition-colors hover:text-accent"
        >
          <svg
            className="h-7 w-7 shrink-0"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <rect x="1" y="1" width="26" height="26" rx="6" stroke="#34465a" />
            <path
              d="M8 8h12M8 14h8M8 20h12"
              stroke="#56d4c4"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="20" cy="14" r="2" fill="#56d4c4" />
          </svg>
          <span>Senet</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-controls="primary-navigation"
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-text transition-colors hover:border-border-strong hover:bg-bg-subtle md:hidden"
        >
          {open ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M4 4l10 10M14 4L4 14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M2 5h14M2 9h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-0 top-[68px] flex-col gap-1 border-b border-border bg-bg-elevated px-5 py-4 md:static md:flex md:flex-row md:items-center md:gap-5 md:border-none md:bg-transparent md:p-0`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2 text-sm font-medium text-text-muted transition-colors hover:text-text md:px-1 md:py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com/Senet-code/Senet-code.github.io/tree/main/docs"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex min-h-10 items-center justify-center rounded-md border border-border-strong px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-accent hover:bg-accent/10 md:mt-0 md:ml-1"
          >
            Documentation
          </a>
        </nav>
      </div>
    </header>
  );
}
