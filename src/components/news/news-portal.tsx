"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Clock3,
  MapPin,
  Pin,
  Search,
  X,
} from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  newsCategories,
  newsCategoryStyles,
  type NewsArticle,
  type NewsCategory,
} from "@/lib/news-data";

export function NewsPortal({ articles }: { articles: NewsArticle[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<NewsCategory | "Semua">("Semua");
  const [onlySaved, setOnlySaved] = useState(false);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([
    "jadwal-uas-ganjil-2026-2027-dan-pembagian-ruang",
  ]);

  const featured = useMemo(
    () => articles.find((item) => item.featured) ?? articles[0],
    [articles],
  );

  const pinned = useMemo(
    () => articles.filter((item) => item.pinned),
    [articles],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return articles.filter((article) => {
      if (category !== "Semua" && article.category !== category) return false;
      if (onlySaved && !savedSlugs.includes(article.slug)) return false;
      if (!needle) return true;

      return (
        article.title.toLowerCase().includes(needle) ||
        article.excerpt.toLowerCase().includes(needle) ||
        article.source.toLowerCase().includes(needle) ||
        article.tags.some((tag) => tag.toLowerCase().includes(needle))
      );
    });
  }, [articles, category, onlySaved, savedSlugs, query]);

  const isDefaultView =
    category === "Semua" && !onlySaved && query.trim().length === 0;

  const listArticles = isDefaultView
    ? filtered.filter((item) => item.slug !== featured?.slug)
    : filtered;

  function toggleSave(slug: string) {
    setSavedSlugs((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    );
  }

  function resetFilters() {
    setQuery("");
    setCategory("Semua");
    setOnlySaved(false);
  }

  return (
    <div className="space-y-6 pb-4">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="type-eyebrow text-brand-700">
            Portal informasi mahasiswa
          </p>
          <h2 className="type-h1 mt-1.5 text-ink-900">
            Berita & Pengumuman Kampus
          </h2>
          <p className="type-body mt-2 max-w-2xl text-ink-500">
            Jadwal akademik, info beasiswa, pemeliharaan ruangan, hingga agenda
            kemahasiswaan dalam satu tempat.
          </p>
        </div>
        <span className="self-start rounded-pill border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink-600 shadow-card sm:self-auto">
          {articles.length} kabar terbaru
        </span>
      </section>

      {isDefaultView && featured ? (
        <section
          aria-label="Berita utama"
          className="relative overflow-hidden rounded-xl bg-brand-600 p-5 text-white shadow-soft sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 size-64 rounded-full bg-brand-700/60 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 size-56 rounded-full bg-on-brand-soft/15 blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-pill bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">
                  Berita Utama
                </span>
                <span className="rounded-pill bg-brand-700/80 px-2.5 py-1 text-xs font-semibold text-on-brand-soft">
                  {featured.category}
                </span>
                <span className="text-xs text-on-brand-muted">
                  {featured.dateLabel} · {featured.readMinutes} mnt baca
                </span>
              </div>

              <h3 className="type-h2 mt-3 text-white">{featured.title}</h3>
              <p className="type-body mt-2.5 max-w-2xl text-on-brand-soft">
                {featured.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <ButtonLink
                  href={`/berita/${featured.slug}`}
                  variant="light"
                  size="sm"
                >
                  Baca selengkapnya
                  <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
                <button
                  type="button"
                  onClick={() => toggleSave(featured.slug)}
                  aria-pressed={savedSlugs.includes(featured.slug)}
                  className="inline-flex h-11 items-center gap-1.5 rounded-pill border border-white/35 bg-white/10 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Bookmark
                    className={cn(
                      "size-4",
                      savedSlugs.includes(featured.slug) && "fill-current",
                    )}
                    aria-hidden="true"
                  />
                  {savedSlugs.includes(featured.slug) ? "Tersimpan" : "Simpan"}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-brand-700/45 p-4 backdrop-blur-xs">
              <p className="text-xs font-semibold tracking-[0.12em] text-on-brand-muted uppercase">
                Poin penting
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-on-brand-soft">
                {featured.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-on-brand-soft"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section aria-label="Pencarian dan filter berita" className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-ink-600"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari berita, beasiswa, UAS, atau ruangan..."
              aria-label="Cari berita mahasiswa"
              className="h-12 w-full rounded-xl border border-border bg-surface pr-10 pl-10 text-base text-ink-900 shadow-card placeholder:text-ink-muted focus:border-brand-600"
            />
            {query ? (
              <button
                type="button"
                aria-label="Hapus pencarian"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-2.5 grid size-8 -translate-y-1/2 place-items-center rounded-full text-ink-600 hover:bg-surface-muted hover:text-ink-900"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setOnlySaved((current) => !current)}
            aria-pressed={onlySaved}
            className={cn(
              "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors",
              onlySaved
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-border bg-surface text-ink-700 shadow-card hover:border-brand-200 hover:text-brand-600",
            )}
          >
            <Bookmark
              className={cn("size-4", onlySaved && "fill-current")}
              aria-hidden="true"
            />
            Tersimpan
            <span
              className={cn(
                "rounded-pill px-2 py-0.5 text-xs tabular-nums",
                onlySaved
                  ? "bg-white/20 text-white"
                  : "bg-brand-100 text-brand-600",
              )}
            >
              {savedSlugs.length}
            </span>
          </button>
        </div>

        <div
          role="group"
          aria-label="Filter kategori berita"
          className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
        >
          {(["Semua", ...newsCategories] as const).map((item) => {
            const active = category === item;
            const count =
              item === "Semua"
                ? articles.length
                : articles.filter((a) => a.category === item).length;

            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item)}
                className={cn(
                  "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-pill px-3.5 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "bg-brand-600 text-white"
                    : "border border-border bg-surface text-ink-700 shadow-card hover:bg-brand-100 hover:text-brand-600",
                )}
              >
                {item}
                <span
                  className={cn(
                    "rounded-pill px-1.5 py-0.25 text-[11px] tabular-nums",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-surface-muted text-ink-600",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {isDefaultView && pinned.length > 0 ? (
        <section
          aria-label="Pengumuman penting"
          className="card-soft border-l-4 border-l-brand-600 p-4 sm:p-5"
        >
          <div className="flex items-center gap-2">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
              <Pin className="size-4" aria-hidden="true" />
            </span>
            <h3 className="font-display text-base font-bold text-ink-900">
              Pengumuman Penting
            </h3>
          </div>
          <ul className="mt-3 divide-y divide-border">
            {pinned.map((item) => (
              <li key={item.slug} className="py-2.5 first:pt-0 last:pb-0">
                <Link
                  href={`/berita/${item.slug}`}
                  className="group flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="text-sm font-semibold text-ink-900 group-hover:text-brand-600">
                    {item.title}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-600">
                    {item.dateLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-label="Daftar berita mahasiswa">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="type-h3 text-ink-900">
            {onlySaved
              ? "Artikel tersimpan"
              : category === "Semua"
                ? "Kabar terbaru"
                : `Kategori: ${category}`}
          </h3>
          <p className="text-xs text-ink-500" aria-live="polite">
            Menampilkan {listArticles.length} artikel
          </p>
        </div>

        {listArticles.length === 0 ? (
          <div className="card-soft border-dashed p-8 text-center">
            <p className="font-display text-lg font-bold text-ink-900">
              Belum ada berita yang cocok.
            </p>
            <p className="mt-1 text-sm text-ink-500">
              Coba ubah kata kunci pencarian atau pilih kategori lain.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={resetFilters}
            >
              Reset filter
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {listArticles.map((article) => {
              const saved = savedSlugs.includes(article.slug);

              return (
                <article
                  key={article.slug}
                  className="card-soft flex min-w-0 flex-col justify-between p-5 transition-shadow hover:shadow-float"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "rounded-pill px-2.5 py-0.5 text-xs font-semibold",
                            newsCategoryStyles[article.category],
                          )}
                        >
                          {article.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-ink-500">
                          <Clock3 className="size-3.5" aria-hidden="true" />
                          {article.readMinutes} mnt
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSave(article.slug)}
                        aria-pressed={saved}
                        aria-label={
                          saved
                            ? `Hapus ${article.title} dari tersimpan`
                            : `Simpan ${article.title}`
                        }
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full border transition-colors",
                          saved
                            ? "border-brand-200 bg-brand-100 text-brand-600"
                            : "border-border bg-surface-muted text-ink-600 hover:border-brand-200 hover:text-brand-600",
                        )}
                      >
                        <Bookmark
                          className={cn("size-4", saved && "fill-current")}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <Link
                      href={`/berita/${article.slug}`}
                      className="group mt-3 block"
                    >
                      <h4 className="font-display text-lg font-bold leading-snug text-ink-900 group-hover:text-brand-600">
                        {article.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-500">
                        {article.excerpt}
                      </p>
                    </Link>
                  </div>

                  <div className="mt-4 space-y-3 border-t border-border pt-3.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
                      <span className="font-semibold text-ink-700">
                        {article.source}
                      </span>
                      <span>· {article.dateLabel}</span>
                      {article.location ? (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {article.location}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={`/berita/${article.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 hover:underline"
                      >
                        Baca berita
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                      {article.relatedHref && article.relatedLabel ? (
                        <Link
                          href={article.relatedHref}
                          className="inline-flex items-center gap-1 rounded-pill bg-surface-muted px-2.5 py-1 text-xs font-semibold text-ink-700 transition-colors hover:bg-brand-100 hover:text-brand-600"
                        >
                          {article.relatedLabel}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
