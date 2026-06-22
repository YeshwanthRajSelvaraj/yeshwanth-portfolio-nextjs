import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://yeshwanthrajselvaraj.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Yeshwanth Raj Selvaraj — AI Researcher & Cloud Security Engineer",
  description:
    "Portfolio of Yeshwanth Raj Selvaraj — AI researcher and cloud security engineer working on quantum error mitigation, reinforcement learning, multi-cloud forensics, and post-quantum-ready infrastructure.",
  keywords: [
    "Yeshwanth Raj Selvaraj",
    "AI Researcher",
    "Quantum Computing",
    "Cloud Security Engineer",
    "Machine Learning",
    "Reinforcement Learning",
    "Cybersecurity Researcher",
    "Amrita Vishwa Vidyapeetham",
  ],
  authors: [{ name: "Yeshwanth Raj Selvaraj" }],
  openGraph: {
    title: "Yeshwanth Raj Selvaraj — AI Researcher & Cloud Security Engineer",
    description:
      "AI researcher and cloud security engineer working on quantum error mitigation, reinforcement learning, and multi-cloud forensics.",
    url: siteUrl,
    siteName: "Yeshwanth Raj Selvaraj",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yeshwanth Raj Selvaraj — AI Researcher & Cloud Security Engineer",
    description:
      "AI researcher and cloud security engineer working on quantum error mitigation, reinforcement learning, and multi-cloud forensics.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yeshwanth Raj Selvaraj",
  jobTitle: "AI Researcher & Cloud Security Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Amrita Vishwa Vidyapeetham",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-void text-parchment font-body antialiased selection:bg-signal/30 selection:text-parchment">
        {children}
      </body>
    </html>
  );
}
