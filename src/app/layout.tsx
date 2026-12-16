import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";

import { Providers } from "@/components/providers";
import { site } from "@/content/site";
import { inter, jetbrains, nohemi } from "@/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  keywords: [
    "Hardeep Dilip Shetty",
    "Hardeep Shetty",
    "Software Engineer",
    "Full Stack Engineer",
    "Backend Engineer",
    "Applied AI Engineer",
    "Python",
    "FastAPI",
    "TypeScript",
    "Next.js",
    "Model Context Protocol",
  ],
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#F3F1EC",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  email: `mailto:${site.email}`,
  url: site.github,
  sameAs: [site.github, site.linkedin, site.blog],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${nohemi.variable} ${jetbrains.variable} relative overflow-x-hidden bg-[var(--color-bg-canvas)] font-sans text-[var(--color-text-primary)] antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
