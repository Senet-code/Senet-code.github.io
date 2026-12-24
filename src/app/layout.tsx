import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://senet-code.github.io";
const REPO_URL = "https://github.com/Senet-code/Senet-code.github.io";
const SITE_TITLE = "Senet — Agentic SDLC Platform";
const SITE_DESCRIPTION =
  "Senet is an early-stage Agentic Software Development Lifecycle (SDLC) platform turning natural-language ideas into structured requirements, tasks, and human-reviewed software.";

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

export const viewport: Viewport = {
  themeColor: "#56d4c4",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_TITLE} | From Idea to Structured Software`,
    template: "%s | Senet",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Senet",
  keywords: [
    "Senet",
    "Agentic SDLC",
    "Software Development Lifecycle",
    "AI coding agents",
    "agent orchestration",
    "task decomposition",
    "structured requirements",
    "human-in-the-loop",
    "software engineering automation",
  ],
  authors: [{ name: "Senet-code", url: REPO_URL }],
  creator: "Senet-code",
  publisher: "Senet-code",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "Senet",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Senet — Agentic SDLC Platform: From idea to structured software",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        alt: "Senet — Agentic SDLC Platform: From idea to structured software",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Senet-code",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
      sameAs: [REPO_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Senet",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: `${SITE_TITLE} | From Idea to Structured Software`,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${SITE_URL}/#project`,
      name: "Senet",
      description: SITE_DESCRIPTION,
      url: `${SITE_URL}/`,
      codeRepository: REPO_URL,
      license: "https://opensource.org/licenses/MIT",
      author: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-bg text-text antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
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
