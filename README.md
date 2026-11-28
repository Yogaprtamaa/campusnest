# CampusNest

Peta ruangan kampus dan pengajuan peminjaman dalam satu alur. Prototipe untuk
STACK 2026 (GDGoC ITB), Case 1: Smarter Campus and Learning.

- PRD dan design system: lihat `brand.md` dan dokumen PRD di folder unduhan.
- Status progres terhadap studi UMS EdLink/SEVIMA: lihat `PROGRESS.md`.
- Stack: Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.
- Data saat ini: demo sintetis untuk Gedung Labtek V, lantai 1–3.

## Menjalankan

```bash
pnpm install
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000).

```bash
pnpm lint    # ESLint
pnpm build   # production build
```

## Yang sudah ada

- Token desain di `src/app/globals.css` (`@theme`) dan dokumentasi di `brand.md`.
- Landing page anti-AI: angka survei asli dengan keterbatasannya, contoh error
  bentrok, dan daftar batas prototipe.
- App shell: top bar desktop, bottom nav 4 item di mobile.
- `/peta`: floor plan SVG interaktif per lantai, pencarian kode/nama, filter
  kapasitas, legenda status, dan daftar ruangan sebagai alternatif peta.
- `/booking-saya`: empty state dan penjelasan arti status.
- `/masuk`: form email kampus dengan validasi domain dan pengungkapan bahwa
  Supabase belum tersambung.

## Belum ada (sesuai PRD)

- Supabase Auth, skema database, RLS, dan constraint `bookings_no_overlap`.
- Form booking dan penolakan bentrok yang tersimpan.
- Dashboard admin.
- Uji konkurensi, deploy, dan data gedung pilot final.

## Struktur

```
src/
  app/
    layout.tsx            # font, metadata, lang="id", skip link
    page.tsx              # landing
    (app)/                # shell untuk halaman kerja
      layout.tsx
      peta/page.tsx
      booking-saya/page.tsx
      masuk/page.tsx
  components/             # floor plan, status chip, nav, footer, form
  lib/
    pilot-data.ts         # data demo deterministik
    cn.ts
```

## Pengungkapan AI

Claude, Gemini, dan DeepSeek dipakai sebagai asisten. Setiap keputusan desain dan
kode perlu direview dan bisa dijelaskan oleh anggota tim.
