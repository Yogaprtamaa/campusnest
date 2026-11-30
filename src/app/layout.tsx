import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-display-family",
  display: "swap",
});

const sans = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  weight: "200 800",
  style: "normal",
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
  themeColor: "#126395",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-clip bg-canvas text-ink-700">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-brand-600 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Lewati ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
