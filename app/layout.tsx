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
  title: "Beijixin - Intelligent Cloud Solutions & Payment Orchestration",
  description:
    "Beijixin provides enterprise-grade cloud solutions, global payment orchestration with Stripe, Alipay, WeChat Pay, and digital transformation tools to help businesses scale worldwide.",
  keywords: ["cloud solutions", "payment orchestration", "SaaS", "Alipay integration", "Stripe", "digital transformation", "business software"],
  metadataBase: new URL("https://beijixin.org"),
  openGraph: {
    title: "Beijixin - Intelligent Cloud Solutions",
    description:
      "Enterprise-grade cloud solutions and payment orchestration for global businesses. Accept Alipay, WeChat Pay, and 50+ payment methods.",
    url: "https://beijixin.org",
    siteName: "Beijixin",
    type: "website",
  },
  alternates: {
    canonical: "https://beijixin.org",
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