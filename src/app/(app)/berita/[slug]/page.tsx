import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Pin,
  User,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  articleBySlug,
  newsArticles,
  newsCategoryStyles,
  relatedArticles,
} from "@/lib/news-data";

export const metadata = {
  title: "Detail Berita",
  description: "Artikel dan pengumuman resmi untuk mahasiswa di CampusNest.",
};

export function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = relatedArticles(article, 3);

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-4">
      <Link
        href="/berita"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Kembali ke Portal Berita
      </Link>

      <article className="card-soft p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "rounded-pill px-3 py-1 text-xs font-semibold",
              newsCategoryStyles[article.category],
            )}
          >
            {article.category}
          </span>
          {article.pinned ? (
            <span className="inline-flex items-center gap-1 rounded-pill bg-sun-100 px-2.5 py-1 text-xs font-semibold text-ink-900">
              <Pin className="size-3" aria-hidden="true" />
              Pengumuman Penting
            </span>
          ) : null}
        </div>

        <h1 className="type-h1 mt-3 text-ink-900">{article.title}</h1>
        <p className="type-body mt-3 text-ink-600">{article.excerpt}</p>

        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-y border-border py-3.5 text-xs text-ink-500 sm:text-sm">
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink-900">
            <User className="size-4 text-brand-600" aria-hidden="true" />
            {article.source}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden="true" />
            {article.dateLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="size-4" aria-hidden="true" />
            {article.readMinutes} menit baca
          </span>
          {article.location ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden="true" />
              {article.location}
            </span>
          ) : null}
        </div>

        {article.highlights.length > 0 ? (
          <div className="mt-5 rounded-2xl border-l-4 border-brand-600 bg-brand-100/55 p-4 sm:p-5">
            <p className="type-eyebrow text-brand-700">Poin penting</p>
            <ul className="mt-2.5 space-y-2 text-sm text-ink-900">
              {article.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-6 space-y-4">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph} className="type-body text-ink-700">
              {paragraph}
            </p>
          ))}
        </div>

        {article.relatedHref && article.relatedLabel ? (
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-surface-muted p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
                Tindak lanjut cepat
              </p>
              <p className="mt-0.5 text-sm font-semibold text-ink-900">
                Langsung buka layanan terkait di portal CampusNest.
              </p>
            </div>
            <ButtonLink
              href={article.relatedHref}
              size="sm"
              className="w-full sm:w-auto"
            >
              {article.relatedLabel}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-4">
          <span className="text-xs font-semibold text-ink-500">Topik:</span>
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-pill bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink-600"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>

      <section aria-label="Berita lainnya">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="type-h3 text-ink-900">Berita lainnya</h2>
          <Link
            href="/berita"
            className="text-sm font-semibold text-brand-600 hover:text-brand-700 hover:underline"
          >
            Semua berita
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/berita/${item.slug}`}
              className="card-soft group flex flex-col justify-between p-4 transition-shadow hover:shadow-float"
            >
              <div>
                <span
                  className={cn(
                    "inline-block rounded-pill px-2.5 py-0.5 text-[11px] font-semibold",
                    newsCategoryStyles[item.category],
                  )}
                >
                  {item.category}
                </span>
                <h3 className="mt-2 font-display text-sm font-bold leading-snug text-ink-900 group-hover:text-brand-600">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-xs text-ink-500">{item.dateLabel}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
