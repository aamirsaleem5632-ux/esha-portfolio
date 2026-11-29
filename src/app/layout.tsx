import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Cormorant_Garamond, Caveat } from "next/font/google";
import { Providers } from "@/components/Providers";
import { MouseEffects } from "@/components/MouseEffects";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://esha-portfolio-orpin.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.positioning}`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Portfolio of Esha Amir Choudhary — Aspiring AI Developer, Vibe Coder, and AI Agent Learner from Pakistan building AI-powered applications and modern web experiences.",
  keywords: [
    "Esha Amir Choudhary",
    "AI Developer",
    "Vibe Coder",
    "AI Agent Learner",
    "Next.js Portfolio",
    "Context Engineering",
    "Pakistan",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: PROFILE.name,
    title: `${PROFILE.name} — ${PROFILE.positioning}`,
    description: PROFILE.intro,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.positioning}`,
    description: PROFILE.intro,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.positioning,
    description: PROFILE.intro,
    email: `mailto:${PROFILE.email}`,
    url: siteUrl,
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK",
    },
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${cormorant.variable} ${caveat.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#faf6ee] text-[#1a281e] antialiased flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>
          <MouseEffects />
          {children}
        </Providers>
      </body>
    </html>
  );
}
