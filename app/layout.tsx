import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nishang-portfolio.vercel.app"),
  title: {
    default: "Nishang Lingalwar — AI & Data Engineer",
    template: "%s | Nishang Lingalwar",
  },
  description:
    "My personal portfolio as an AI/Data Engineer and MSc Data Analytics graduate based in Dublin, Ireland, holding Stamp 1G and building scalable AI systems, RAG applications, and intelligent data products.",
  keywords: [
    "Nishang Lingalwar",
    "AI Engineer",
    "Data Engineer",
    "Data Scientist",
    "Machine Learning Engineer",
    "Python Developer",
    "FastAPI",
    "RAG",
    "LLM",
    "Ireland",
  ],
  authors: [{ name: "Nishang Lingalwar" }],
  creator: "Nishang Lingalwar",
  openGraph: {
    title: "Nishang Lingalwar — AI & Data Engineer",
    description:
      "A little curiosity. A lot of building. AI systems, data pipelines, and useful software by Nishang Lingalwar, based in Dublin.",
    url: "https://nishang-portfolio.vercel.app",
    siteName: "Nishang Lingalwar Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nishang Lingalwar portfolio preview",
      },
    ],
    locale: "en_IE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nishang Lingalwar — AI & Data Engineer",
    description:
      "I build scalable AI systems, LLM applications, and data engineering work from Ireland.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <noscript>
          <style>{`[data-reveal], .hero-copy [style] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <a
          href="#content"
          className="sr-only z-[100] bg-[#23251f] px-4 py-3 text-sm text-[#f3f2eb] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
