import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Senet — Agentic SDLC Platform",
  description:
    "Senet is an Agentic Software Development Lifecycle platform under development: structured requirements, task decomposition, agent orchestration, and human-in-the-loop review.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-bg text-text antialiased">
        <div className="grain-overlay fixed inset-0 z-50" aria-hidden="true" />
        <a
          href="#main-content"
          className="fixed left-4 -top-24 z-50 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition-all focus:top-3"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
