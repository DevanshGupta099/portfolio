import type { Metadata, Viewport } from "next";
import {
  Anton,
  Archivo,
  Instrument_Serif,
  JetBrains_Mono,
  Shippori_Mincho,
} from "next/font/google";
import { MotionProvider } from "@/components/core/MotionContext";
import { LenisProvider } from "@/components/core/LenisProvider";
import { WebGLCanvas } from "@/components/core/WebGLCanvas";
import { Preloader } from "@/components/core/Preloader";
import { Header } from "@/components/layout/Header";
import { SITE_URL } from "@/lib/site";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

const shipporiMincho = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-kanji",
  preload: false,
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F4F1EA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: "Devansh Gupta — Volume 01 · Full-Stack & Applied AI Engineer",
  description:
    "Editorial Volume 01 portfolio of Devansh Gupta — Full-Stack Developer & Applied AI Engineer in Bengaluru & New Delhi. Next.js, TypeScript, Node.js, FastAPI, Kafka, LLMs, and shipped systems.",
  keywords: [
    "Devansh Gupta",
    "Full-Stack Developer",
    "Applied AI Engineer",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "PostgreSQL",
    "Apache Kafka",
    "Bengaluru",
    "Christ University",
  ],
  authors: [{ name: "Devansh Gupta", url: "https://github.com/DevanshGupta099" }],
  creator: "Devansh Gupta",
  openGraph: {
    title: "Devansh Gupta — Volume 01 · Full-Stack & Applied AI Engineer",
    description:
      "Volume 01: Full-stack systems, distributed architectures, and applied AI pipelines shipped end to end by Devansh Gupta.",
    url: SITE_URL,
    siteName: "Devansh Gupta — Vol. 01",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/media/hero-poster.jpg",
        width: 1200,
        height: 630,
        alt: "Devansh Gupta — Volume 01 Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devansh Gupta — Volume 01 · Full-Stack & Applied AI Engineer",
    description:
      "Volume 01: Full-stack systems, distributed architectures, and applied AI pipelines shipped end to end.",
    images: ["/media/hero-poster.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const bootstrapScript = `
(function(){
  try {
    var root = document.documentElement;
    var savedTheme = localStorage.getItem("dg-theme");
    if (savedTheme && ["paper", "blood", "aged", "indigo", "moss"].indexOf(savedTheme) > -1) {
      root.setAttribute("data-theme", savedTheme);
    }
    var savedMotion = localStorage.getItem("dg-motion");
    if (!savedMotion) {
      savedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on";
    }
    root.setAttribute("data-motion", savedMotion);
    root.classList.add("js");
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.hero.name,
    jobTitle: portfolioData.hero.role,
    url: SITE_URL,
    email: portfolioData.contact.email,
    sameAs: [
      portfolioData.contact.githubUrl,
      portfolioData.contact.linkedinUrl,
      portfolioData.contact.leetcodeUrl,
    ],
  };

  return (
    <html
      lang="en"
      data-theme="paper"
      data-motion="on"
      suppressHydrationWarning
      className={`${anton.variable} ${archivo.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${shipporiMincho.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrapScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-paper)] text-[var(--ink-primary)] font-sans antialiased selection:bg-[var(--accent-vermilion)] selection:text-[var(--bg-panel)]">
        <MotionProvider>
          <LenisProvider>
            <Preloader />
            <WebGLCanvas />
            <div className="relative z-10 flex min-h-screen flex-col">
              <Header />
              <div className="flex-1">{children}</div>
            </div>
          </LenisProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
