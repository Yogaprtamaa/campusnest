import { cn } from "@/lib/cn";

const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16];

type Booking = {
  id: string;
  room: string;
  title: string;
  start: number;
  end: number;
  row: number;
  tone: "lilac" | "mint" | "peach" | "sun";
};

const bookings: Booking[] = [
  {
    id: "b1",
    room: "3.04",
    title: "Review proposal",
    start: 8,
    end: 10,
    row: 0,
    tone: "peach",
  },
  {
    id: "b2",
    room: "3.02",
    title: "Rapat divisi",
    start: 10,
    end: 12,
    row: 1,
    tone: "lilac",
  },
  {
    id: "b3",
    room: "3.03",
    title: "Praktikum",
    start: 13,
    end: 15,
    row: 2,
    tone: "mint",
  },
  {
    id: "b4",
    room: "2.01",
    title: "Belajar",
    start: 14.5,
    end: 16,
    row: 3,
    tone: "sun",
  },
];

const toneClass: Record<Booking["tone"], string> = {
  lilac: "border-lilac-500 bg-mist-100",
  mint: "border-brand-500 bg-mint-100",
  peach: "border-action bg-peach-100",
  sun: "border-accent-yellow bg-sun-100",
};

function pct(hoursFromStart: number) {
  return (hoursFromStart / (hours[hours.length - 1] - hours[0])) * 100;
}

function formatTime(value: number) {
  const hour = Math.floor(value);
  const minute = value % 1 === 0.5 ? "30" : "00";
  return `${String(hour).padStart(2, "0")}.${minute}`;
}

export function TodayTimeline() {
  return (
    <article className="card-soft min-w-0 overflow-hidden p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="type-eyebrow text-brand-700">Jadwal</p>
          <h2 className="type-h3 mt-1 text-ink-900">Aktivitas hari ini</h2>
        </div>
        <p className="rounded-pill bg-mint-100 px-3 py-1 text-xs font-semibold text-brand-900">
          Kam, 26 Nov
        </p>
      </div>

      <ol className="mt-4 space-y-2.5 sm:sr-only">
        {bookings.map((booking) => (
          <li
            key={booking.id}
            className={cn(
              "flex items-center justify-between gap-3 rounded-xl border-l-4 px-3 py-2.5 text-xs font-semibold",
              toneClass[booking.tone],
            )}
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink-900">
                {booking.title}
              </p>
              <p className="mt-0.5 tabular-nums text-ink-600">
                {formatTime(booking.start)}–{formatTime(booking.end)} WIB
              </p>
            </div>
            <span className="shrink-0 rounded-md bg-surface/90 px-2 py-1 font-bold tabular-nums text-ink-900">
              Ruang {booking.room}
            </span>
          </li>
        ))}
      </ol>

      <div className="no-scrollbar mt-4 hidden min-w-0 overflow-x-auto pb-1 sm:block">
        <div aria-hidden="true" className="relative h-[280px] min-w-[720px]">
          <div className="grid grid-cols-9 text-xs font-semibold tabular-nums text-ink-500">
            {hours.map((hour) => (
              <span key={hour}>{String(hour).padStart(2, "0")}.00</span>
            ))}
          </div>

          <div className="absolute inset-x-0 top-8 bottom-0">
            {hours.map((hour) => (
              <span
                key={hour}
                className="absolute top-0 bottom-0 border-l border-dashed border-mist-200"
                style={{ left: `${pct(hour - hours[0])}%` }}
              />
            ))}

            <span
              className="absolute top-0 bottom-0 border-l-2 border-lilac-500"
              style={{ left: `${pct(13 - hours[0])}%` }}
            >
              <span className="absolute -top-1 -left-1.5 size-3 rounded-full bg-lilac-500" />
            </span>

            {bookings.map((booking) => (
              <div
                key={booking.id}
                className={cn(
                  "absolute flex h-9 items-center gap-2 overflow-hidden rounded-md border-l-4 px-3 text-xs font-semibold",
                  toneClass[booking.tone],
                )}
                style={{
                  left: `${pct(booking.start - hours[0])}%`,
                  width: `${pct(booking.end - booking.start)}%`,
                  top: `${44 + booking.row * 52}px`,
                }}
              >
                <span className="rounded-md bg-surface/80 px-1.5 py-0.5 font-bold tabular-nums text-ink-900">
                  {booking.room}
                </span>
                <span className="truncate text-ink-900">{booking.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-ink-500">
        <span className="hidden sm:inline">
          Geser untuk melihat jam lain.{" "}
        </span>
        Data demo sintetis.
      </p>
    </article>
  );
}
