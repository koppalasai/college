import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollReset } from "@/components/layout/ScrollReset";
import { SITE_INFO } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_INFO.fullName} (${SITE_INFO.shortName}) | Vizianagaram`,
    template: `%s | ${SITE_INFO.shortName} Vizianagaram`,
  },
  description:
    "Avanthi's Research & Technological Academy (ARTA), Bhogapuram, Vizianagaram — AICTE Approved, JNTU-GV Affiliated Engineering & Management Academy established in 2008.",
  keywords: [
    "ARTA",
    "Avanthi's Research and Technological Academy",
    "Bhogapuram Engineering College",
    "Vizianagaram B.Tech MBA M.Tech",
    "JNTU-GV Affiliated College",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[var(--arta-charcoal)]">
        <ScrollReset />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
