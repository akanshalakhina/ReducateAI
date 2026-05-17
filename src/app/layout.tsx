import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

/* ── Fonts ────────────────────────────────────────── */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

/* ── SEO Metadata ─────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "ReducateAI — Elevate Learning with Intelligent Mastery",
    template: "%s | ReducateAI",
  },
  description:
    "ReducateAI is a premium EdTech platform that uses advanced AI to create personalized learning paths, deliver live masterclasses, and help you land your dream tech job.",
  keywords: [
    "EdTech",
    "AI learning",
    "online education",
    "coding bootcamp",
    "personalized learning",
    "ReducateAI",
  ],
  authors: [{ name: "ReducateAI Team" }],
  creator: "ReducateAI",
  metadataBase: new URL("https://reducateai.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://reducateai.com",
    title: "ReducateAI — Elevate Learning with Intelligent Mastery",
    description:
      "Premium AI-powered EdTech platform for the modern learner. Personalized paths, live sessions, 94% placement rate.",
    siteName: "ReducateAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReducateAI — Elevate Learning with Intelligent Mastery",
    description:
      "Premium AI-powered EdTech platform. Personalized learning paths, live masterclasses, 94% placement rate.",
    creator: "@reducateai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#14b8a6",
  colorScheme: "dark",
};

/* ── Root Layout ──────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} h-full dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
