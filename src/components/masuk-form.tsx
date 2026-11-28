"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function MasukForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim().toLowerCase();

    if (!value) {
      setError("Masukkan email kampus.");
      setInfo(null);
      emailRef.current?.focus();
      return;
    }

    if (!value.endsWith("@itb.ac.id")) {
      setError(
        "Gunakan email berakhiran @itb.ac.id. Domain lain ditolak di server.",
      );
      setInfo(null);
      emailRef.current?.focus();
      return;
    }

    setError(null);
    setInfo(
      "Email kampus valid. Autentikasi Supabase belum dikonfigurasi di scaffold ini, jadi belum ada tautan yang dikirim.",
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <p className="type-eyebrow text-brand-700">Akun kampus</p>
      <h1 className="type-h1 mt-2 text-brand-900">
        Masuk dengan email kampus
      </h1>
      <p className="type-body mt-2 text-ink-500">
        Gunakan email berakhiran @itb.ac.id. Domain lain ditolak di server,
        bukan hanya di form.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="card-soft mt-6 p-5 sm:p-6"
      >
        <label
          htmlFor="email"
          className="mb-1 block text-sm font-semibold text-brand-900"
        >
          Email kampus
        </label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "email-error" : "email-help"}
          placeholder="nama@itb.ac.id"
          className={cn(
            "h-12 w-full rounded-md border-2 bg-cream-50 px-3 text-base text-ink-700 placeholder:text-ink-500",
            error ? "border-action" : "border-line",
          )}
        />
        <p id="email-help" className="mt-1 text-sm text-ink-500">
          Contoh: nama@itb.ac.id
        </p>

        {error && (
          <p
            id="email-error"
            role="alert"
            className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-action-hover"
          >
            <AlertCircle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            {error}
          </p>
        )}

        {info && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2 rounded-md border-2 border-brand-500 bg-brand-100 p-3 text-sm text-brand-900"
          >
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {info}
          </div>
        )}

        <Button type="submit" className="mt-5 w-full">
          Kirim tautan masuk
        </Button>
      </form>

      <p className="mt-4 text-sm text-ink-500">
        RLS aktif di semua tabel. Hanya role admin yang boleh mengubah status
        booking.
      </p>

      <Link
        href="/dashboard"
        className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-mist-100"
      >
        Buka dashboard demo tanpa login
        <ArrowRight className="size-4 text-brand-700" aria-hidden="true" />
      </Link>
    </div>
  );
}
