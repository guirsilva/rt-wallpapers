import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rtwallpapers-preview.task.dev.br"),
  title: {
    default: "RT Wallpapers · Wallpaper Installation in Houston, TX",
    template: "%s · RT Wallpapers",
  },
  description:
    "Flawless wallpaper installation in Houston and across Texas. 22 years of experience, seamless joints, perfectly matched patterns. Get a free quote.",
  openGraph: {
    title: "RT Wallpapers · Wallpaper Installation in Houston, TX",
    description:
      "22 years of experience. Every seam perfect. Wallpaper installation, murals, removal and commercial projects across Texas.",
    images: ["/images/cases/case_01/case_01_03.jpg"],
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#content"
          className="sr-only z-50 bg-carbon px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <Navbar />
        {/* z-10 + fundo próprio: o conteúdo passa por cima do rodapé (ver FooterReveal) */}
        <main
          id="content"
          className="relative z-10 flex-1 bg-background shadow-[0_30px_40px_-26px_rgb(17_17_17/0.55)]"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
