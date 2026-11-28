import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { KrsPlanner } from "@/components/academic/krs-planner";
import {
  completedCourseCodes,
  krsCourses,
  student,
} from "@/lib/student-data";

export const metadata = {
  title: "Isi KRS",
  description: "Susun KRS dengan validasi SKS, prasyarat, dan bentrok jadwal.",
};

export default function KrsPage() {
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
        <p className="type-eyebrow text-brand-700">Rencana studi</p>
        <h2 className="type-h1 mt-1 text-ink-900">Isi KRS</h2>
        <p className="type-body mt-2 max-w-2xl text-ink-500">
          Pilih mata kuliah, cek prasyarat dan bentrok jadwal, lalu ajukan ke
          dosen PA. Semua data di halaman ini sintetis.
        </p>
      </div>
      <div className="mt-6">
        <KrsPlanner
          courses={krsCourses}
          completedCodes={[...completedCourseCodes]}
          maxSks={student.maxSks}
          advisor={student.advisor}
          periodEnd={student.periodEnd}
        />
      </div>
    </div>
  );
}
