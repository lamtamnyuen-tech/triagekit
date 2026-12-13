import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "triagekit — a maintainer triage CLI for GitHub issue queues",
    template: "%s — triagekit",
  },
  description:
    "Zero-dependency CLI that classifies, prioritizes and deduplicates an issue and PR queue, then writes a digest a maintainer can act on. Includes release notes and repository health checks.",
  keywords: [
    "maintainer tools",
    "issue triage",
    "github cli",
    "open source maintenance",
    "release notes",
    "duplicate detection",
    "cli",
  ],
  metadataBase: new URL("https://lamtamnyuen-tech.github.io/triagekit"),
  openGraph: {
    title: "triagekit — triage the queue, not the vibes",
    description:
      "Turn a messy GitHub issue and PR backlog into a prioritized, deduplicated digest. Zero dependencies, runs offline.",
    url: "https://lamtamnyuen-tech.github.io/triagekit",
    siteName: "triagekit",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "triagekit — a maintainer triage CLI",
    description: "Zero-dependency CLI for issue triage, release notes and repo health.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-zinc-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
