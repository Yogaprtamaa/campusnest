import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-family",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans-family",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CampusNest — Peta dan peminjaman ruangan kampus",
    template: "%s · CampusNest",
  },
  description:
    "Cari ruangan di Labtek V, lihat posisinya di floor plan, dan ajukan peminjaman. Jadwal bentrok ditolak di level database.",
};

export const viewport: Viewport = {
  themeColor: "#083d2b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream-50 text-ink-700">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-brand-900 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream-50"
        >
          Lewati ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
