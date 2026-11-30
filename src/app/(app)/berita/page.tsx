import type { Metadata } from "next";
import { NewsPortal } from "@/components/news/news-portal";
import { newsArticles } from "@/lib/news-data";

export const metadata: Metadata = {
  title: "Portal Berita",
  description:
    "Berita kampus, pengumuman akademik, info beasiswa, dan pembaruan fasilitas untuk mahasiswa.",
};

export default function BeritaPage() {
  return <NewsPortal articles={newsArticles} />;
}
