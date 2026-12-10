import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
});
const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Sandálias Olinda | conforto e beleza!",
  description:
    "Compre no atacado, no varejo ou on-line: site oficial, Magazine Luiza e TikTok Shop da Sandálias Olinda.",
};

export const viewport: Viewport = { themeColor: "#fff8e8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
      <Analytics />
    </html>
  );
}
