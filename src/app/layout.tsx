import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/nav/Navbar";
import { Footer } from "@/components/nav/Footer";
import { AUTHORS } from "@/data/results";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dual-axis-ood.vercel.app"),
  title: "Dual-Axis OOD Detection for Molecular Graphs",
  description:
    "Diagnostic empirical study disentangling chemical invalidity from scaffold novelty across 10,140 Tox21 and SIDER molecular graphs.",
  openGraph: {
    title: "Dual-Axis OOD Detection for Molecular Graphs",
    description:
      "Strong detection of invalid molecules does not mean detection of valid but unfamiliar ones.",
    type: "article",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Dual-Axis OOD Detection summary figure" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dual-Axis OOD Detection for Molecular Graphs",
    description:
      "Diagnostic empirical study disentangling chemical invalidity from scaffold novelty.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  headline:
    "Dual-Axis Out-of-Distribution Detection for Molecular Graphs: Disentangling Chemical Invalidity from Scaffold Novelty",
  author: AUTHORS.map((a) => ({
    "@type": "Person",
    name: a.name,
    affiliation: {
      "@type": "Organization",
      name: "Dept. of CSE(AI), KIET Group of Institutions, Ghaziabad",
    },
  })),
  datePublished: "2026",
  codeRepository: "https://github.com/Amrendra21/Dual-Axis-OOD-Detection",
  license: "https://opensource.org/licenses/MIT",
  abstract:
    "A diagnostic empirical study on 10,140 molecular graphs from Tox21 and SIDER examining whether strong detection of valence-violating corruptions implies detection of valid but unfamiliar scaffolds.",
};

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-[var(--ink)] focus:px-3 focus:py-1.5 focus:text-[var(--bg)]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
