import type { Metadata, Viewport } from "next";
import { Syne, Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ScreenLoader } from "@/components/ui/ScreenLoader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { Navigation } from "@/components/ui/Navigation";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
  preload: true,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#070709",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://devanshgupta.dev"),
  title: "Devansh Gupta // Full-Stack Developer · Software Development · System Architecture",
  description:
    "Portfolio of Devansh Gupta — Full-Stack Developer specializing in Software Development, System Architecture, and Applied AI Pipelines.",
  keywords: [
    "Devansh Gupta",
    "Full-Stack Developer",
    "Software Development",
    "System Architecture",
    "FastAPI",
    "Next.js",
    "React",
    "TypeScript",
    "Computer Vision",
    "New Delhi",
  ],
  authors: [{ name: "Devansh Gupta" }],
  creator: "Devansh Gupta",
  openGraph: {
    title: "Devansh Gupta // Full-Stack Developer · Software Development · System Architecture",
    description:
      "Precision-engineered systems across Full-Stack Web Development, System Architecture, and Applied AI.",
    url: "https://devanshgupta.dev",
    siteName: "Devansh Gupta",
    images: [
      {
        url: "/media/hero-poster.jpg",
        width: 1200,
        height: 630,
        alt: "Devansh Gupta Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Devansh Gupta // Full-Stack Developer · Software Development · System Architecture",
    description:
      "Precision-engineered systems across Full-Stack Web Development, System Architecture, and Applied AI.",
    images: ["/media/hero-poster.jpg"],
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
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-body bg-[#070709] text-[#F8FAFC] antialiased selection:bg-[#FF1E44] selection:text-[#FFFFFF] relative cyber-grid">
        <SmoothScrollProvider>
          <ScreenLoader />
          <NoiseOverlay />
          {/* Ambient Crimson Gradient Auras */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#FF1E44]/15 to-[#9F1239]/10 blur-[140px] z-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-1/2 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#E11D48]/12 to-[#FF1E44]/15 blur-[150px] z-0"
          />
          
          <CustomCursor />
          <Navigation />
          <main className="relative z-10 flex flex-col min-h-screen">
            {children}
          </main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
