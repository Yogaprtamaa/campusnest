import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { KhsViewer } from "@/components/academic/khs-viewer";
import { semesterRecords, student } from "@/lib/student-data";

export const metadata = {
  title: "Kartu Hasil Studi",
  description: "Nilai per semester, IPS, dan IPK kumulatif.",
};

export default function KhsPage() {
  return (
    <div className="pb-4">
      <Link
        href="/akademik"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Kembali ke Akademik
      </Link>
      <div className="mt-4">
        <p className="type-eyebrow text-brand-700">Hasil studi</p>
        <h2 className="type-h1 mt-1 text-ink-900">Kartu Hasil Studi</h2>
        <p className="type-body mt-2 max-w-2xl text-ink-500">
          Nilai akhir tiap semester, IPS, dan IPK kumulatif Raya Putri.
        </p>
      </div>
      <div className="mt-6">
        <KhsViewer
          records={semesterRecords}
          gpa={student.gpa}
          totalSks={student.totalSks}
          currentSks={student.currentSks}
        />
      </div>
    </div>
  );
}
