import type { KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import {
  amenityLabels,
  amenityTypes,
  amenitiesForFloor,
  statusLabels,
  wings,
  type AmenityKind,
  type Floor,
  type Room,
  type RoomStatus,
} from "@/lib/pilot-data";

const fillClass: Record<RoomStatus, string> = {
  empty: "fill-brand-100 stroke-brand-600",
  pending: "fill-sun-100 stroke-status-pending",
  booked: "fill-peach-100 stroke-action",
  off: "fill-surface-muted stroke-status-off",
};

function StatusGlyph({
  status,
  x,
  y,
}: {
  status: RoomStatus;
  x: number;
  y: number;
}) {
  if (status === "empty") {
    return (
      <path
        d={`M${x - 4} ${y} l3 3 l5 -6`}
        fill="none"
        className="stroke-brand-700"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }

  if (status === "pending") {
    return (
      <g
        fill="none"
        className="stroke-brand-900"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx={x} cy={y} r="4.5" />
        <path d={`M${x} ${y - 2.5}V${y}H${x + 2.5}`} />
      </g>
    );
  }

  if (status === "booked") {
    return (
      <g
        fill="none"
        className="stroke-action"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d={`M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`} />
      </g>
    );
  }

  return (
    <g
      fill="none"
      className="stroke-status-off"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <path d={`M${x - 5} ${y - 2}h10M${x - 5} ${y + 2}h10`} />
    </g>
  );
}

export function AmenityIcon({
  kind,
  className,
  size = 24,
}: {
  kind: AmenityKind;
  className?: string;
  /** Ukuran intrinsik: wajib saat ikon ditanam di dalam SVG denah. */
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4", className)}
    >
      {kind === "toilet" && (
        <>
          <circle cx="8" cy="4.5" r="2" />
          <path d="M8 7v6m0 0v7m0-7H5m3 0h3m-3 7 3-7 3 7" />
          <circle cx="16.5" cy="4.5" r="2" />
          <path d="M16.5 7v5m-3 0h6l-3 8z" />
        </>
      )}
      {kind === "lift" && (
        <>
          <rect x="4.5" y="2.8" width="15" height="18.4" rx="2" />
          <path d="M12 6.5l-2 2.5h4zM12 17.5l2-2.5h-4z" />
        </>
      )}
      {kind === "stairs" && (
        <>
          <path d="M3 20h5v-4.5h5V11h5V6.5h3" />
          <path d="M3 20v-2m5-2.5v-2M13 11V9m5-2.5v-2" />
        </>
      )}
      {kind === "musala" && (
        <>
          <path d="M4 20v-8a8 8 0 0 1 16 0v8" />
          <path d="M12 4V2M3 20h18" />
        </>
      )}
      {kind === "loket" && (
        <>
          <path d="M3 9h18M5 9v11M19 9v11" />
          <path d="M7.5 5h9a1.5 1.5 0 0 1 1.5 1.5V9H6V6.5A1.5 1.5 0 0 1 7.5 5z" />
        </>
      )}
      {kind === "pantry" && (
        <>
          <path d="M6 9h12l-1.3 10.3a2 2 0 0 1-2 1.7H9.3a2 2 0 0 1-2-1.7z" />
          <path d="M4.5 6h15M9 6V3.5h6V6" />
        </>
      )}
      {kind === "akses" && (
        <>
          <circle cx="12" cy="4.5" r="2" />
          <path d="M12 7v6h5l2.5 5.5" />
          <path d="M9.5 10.5a5 5 0 1 0 5.5 8" />
        </>
      )}
    </svg>
  );
}

export function FacilityLegend({
  kinds = amenityTypes,
  className,
}: {
  kinds?: readonly AmenityKind[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-2", className)}>
      {kinds.map((kind) => (
        <li
          key={kind}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-700"
        >
          <span className="grid size-6 place-items-center rounded-[6px] border border-line bg-surface text-brand-700">
            <AmenityIcon kind={kind} className="size-4" />
          </span>
          {amenityLabels[kind]}
        </li>
      ))}
    </ul>
  );
}

/**
 * Konteks luar gedung: jalan akses, trotoar, penyeberangan, jalur pejalan
 * kaki, dan parkiran. Digambar di semua lantai supaya orang tahu harus lewat
 * mana untuk sampai ke pintu selatan.
 */
function SiteContext() {
  const carBays = Array.from({ length: 8 }, (_, index) => 44 + index * 43);
  const motorBays = Array.from({ length: 8 }, (_, index) => 424 + index * 28);

  return (
    <g
      role="group"
      aria-label="Area luar gedung: parkiran, jalan akses, dan jalur pejalan kaki"
    >
      <title>Parkiran dan jalan akses</title>

      {/* Plaza masuk dan drop-off */}
      <rect
        x="44"
        y="586"
        width="612"
        height="44"
        rx="8"
        className="fill-cream-100 stroke-line"
        fillOpacity={0.5}
        strokeDasharray="7 5"
        strokeWidth="1.2"
      />
      <text
        x="60"
        y="612"
        className="fill-ink-500"
        fontSize="8"
        fontWeight="600"
        letterSpacing="1.6"
      >
        PLAZA MASUK
      </text>

      {/* Jalan akses dua lajur */}
      <rect
        x="12"
        y="634"
        width="676"
        height="44"
        className="fill-status-off"
        fillOpacity={0.45}
      />
      <line
        x1="20"
        y1="656"
        x2="680"
        y2="656"
        className="stroke-cream-50"
        strokeOpacity={0.9}
        strokeWidth="2"
        strokeDasharray="14 10"
      />
      <text
        x="24"
        y="650"
        className="fill-cream-50"
        fontSize="8"
        fontWeight="600"
        letterSpacing="1.6"
      >
        JALAN AKSES
      </text>
      <path
        d="M600 646h26m-8-4 8 4-8 4"
        fill="none"
        className="stroke-cream-50"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity={0.9}
      />
      <path
        d="M120 668h-26m8-4-8 4 8 4"
        fill="none"
        className="stroke-cream-50"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity={0.7}
      />

      {/* Zebra cross dari parkiran ke pintu selatan */}
      {[0, 1, 2, 3].map((index) => (
        <rect
          key={index}
          x="380"
          y={636 + index * 10.5}
          width="44"
          height="6.5"
          className="fill-cream-50"
          opacity={0.95}
        />
      ))}

      {/* Trotoar, dipotong di ramp masuk kendaraan */}
      <rect
        x="12"
        y="678"
        width="324"
        height="18"
        className="fill-cream-100"
        fillOpacity={0.7}
      />
      <rect
        x="368"
        y="678"
        width="320"
        height="18"
        className="fill-cream-100"
        fillOpacity={0.7}
      />
      <path
        d="M336 678v20m32-20v20"
        className="stroke-ink-500/50"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        fill="none"
      />
      <path
        d="M352 682v11m-4-4 4 4 4-4"
        fill="none"
        className="stroke-ink-500"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Jalur pejalan kaki dari parkiran ke zebra */}
      <rect
        x="392"
        y="696"
        width="24"
        height="80"
        rx="4"
        className="fill-brand-100"
        fillOpacity={0.6}
      />
      <path
        d="M404 700v-16m-4 5 4-5 4 5"
        fill="none"
        className="stroke-brand-500"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        transform="rotate(-90 404 742)"
        x="404"
        y="742"
        textAnchor="middle"
        className="fill-brand-700"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="1.4"
      >
        PEJALAN KAKI
      </text>

      {/* Parkiran mobil */}
      <rect
        x="44"
        y="700"
        width="344"
        height="76"
        rx="8"
        className="fill-cream-50 stroke-line"
        strokeWidth="1.2"
      />
      <text
        x="56"
        y="714"
        className="fill-ink-700"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.4"
      >
        PARKIRAN MOBIL · 8
      </text>
      {carBays.map((x, index) => (
        <g key={x}>
          <line
            x1={x}
            y1="722"
            x2={x}
            y2="772"
            className="stroke-ink-500/35"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />
          {index < 5 ? (
            <rect
              x={x + 10}
              y="730"
              width={22}
              height="34"
              rx="6"
              className="fill-brand-100 stroke-brand-500"
              strokeWidth="1.2"
            />
          ) : (
            <rect
              x={x + 10}
              y="730"
              width="22"
              height="34"
              rx="6"
              className="fill-cream-100 stroke-line"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
          )}
        </g>
      ))}
      <line
        x1="388"
        y1="722"
        x2="388"
        y2="772"
        className="stroke-ink-500/35"
        strokeWidth="1.2"
        strokeDasharray="5 4"
      />

      {/* Parkiran motor */}
      <rect
        x="424"
        y="700"
        width="224"
        height="60"
        rx="8"
        className="fill-cream-50 stroke-line"
        strokeWidth="1.2"
      />
      <text
        x="436"
        y="714"
        className="fill-ink-700"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.4"
      >
        PARKIRAN MOTOR · 8
      </text>
      {motorBays.map((x, index) => (
        <g key={x}>
          <line
            x1={x}
            y1="722"
            x2={x}
            y2="754"
            className="stroke-ink-500/35"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />
          <rect
            x={x + 6}
            y="728"
            width="15"
            height="22"
            rx="4"
            className={
              index < 5
                ? "fill-brand-100 stroke-brand-500"
                : "fill-cream-100 stroke-line"
            }
            strokeWidth="1"
          />
        </g>
      ))}
    </g>
  );
}

type FloorPlanProps = {
  rooms: Room[];
  floor: Floor;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  idPrefix?: string;
  className?: string;
  showTitle?: boolean;
};

export function FloorPlan({
  rooms,
  floor,
  selectedId,
  onSelect,
  idPrefix = "fp",
  className,
  showTitle = true,
}: FloorPlanProps) {
  const interactive = Boolean(onSelect);
  const amenities = amenitiesForFloor(floor);
  const emptyCount = rooms.filter((room) => room.status === "empty").length;

  function handleKeyDown(event: KeyboardEvent<SVGGElement>, roomId: string) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect?.(roomId);
    }
  }

  return (
    <div className={cn("touch-pan-x overflow-x-auto", className)}>
      <p className="mb-2 text-center text-xs text-ink-500 sm:hidden">
        Geser denah ke kanan atau kiri untuk melihat seluruh lantai.
      </p>
      <svg
        viewBox={showTitle ? "0 0 700 796" : "0 52 700 744"}
        role={interactive ? "group" : "img"}
        aria-label={`Denah Labtek V lantai ${floor}, ${rooms.length} ruangan`}
        className="h-auto w-full min-w-[440px]"
      >
        <title>{`Denah Labtek V lantai ${floor}`}</title>
        <defs>
          <pattern
            id={`${idPrefix}-dots`}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="2"
              cy="2"
              r="1"
              className="fill-brand-900"
              fillOpacity={0.22}
            />
          </pattern>
          <pattern
            id={`${idPrefix}-hatch`}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="8"
              className="stroke-action"
              strokeOpacity={0.35}
              strokeWidth="2"
            />
          </pattern>
          <filter
            id={`${idPrefix}-shadow`}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feDropShadow
              dx="0"
              dy="5"
              stdDeviation="5"
              floodColor="#142F40"
              floodOpacity="0.12"
            />
          </filter>
        </defs>

        {/* Lembar denah */}
        <rect
          x="12"
          y="64"
          width="676"
          height="720"
          rx="18"
          className="fill-cream-50 stroke-line"
          strokeWidth="1.5"
        />

        {showTitle && (
          <>
            <text
              x="350"
              y="38"
              textAnchor="middle"
              className="fill-brand-900 font-display"
              fontSize="24"
              fontWeight="700"
              letterSpacing="4"
            >
              LABTEK V
            </text>
            <text
              x="350"
              y="55"
              textAnchor="middle"
              className="fill-ink-500"
              fontSize="9"
              letterSpacing="2.2"
            >
              GEDUNG TEKNIK INFORMATIKA · LANTAI {floor}
            </text>
          </>
        )}

        <text x="30" y="88" className="fill-ink-500" fontSize="9">
          {rooms.length} ruangan · {emptyCount} kosong
        </text>

        {/* Kompas */}
        <g aria-hidden="true">
          <circle
            cx="655"
            cy="88"
            r="17"
            fill="none"
            className="stroke-line"
            strokeWidth="1.5"
          />
          <path d="M655 74l6 18-6-3-6 3z" className="fill-brand-700" />
          <text
            x="655"
            y="118"
            textAnchor="middle"
            className="fill-ink-500"
            fontSize="9"
            letterSpacing="1.5"
          >
            U
          </text>
        </g>

        {/* Atrium */}
        <rect
          x="200"
          y="244"
          width="364"
          height="224"
          rx="12"
          className="fill-cream-100 stroke-line"
          fillOpacity={0.55}
          strokeDasharray="6 5"
          strokeWidth="1.5"
        />
        <text
          x="382"
          y="330"
          textAnchor="middle"
          className="fill-brand-700"
          fontSize="12"
          letterSpacing="3"
          opacity={0.75}
        >
          ATRIUM
        </text>
        <text
          x="382"
          y="346"
          textAnchor="middle"
          className="fill-ink-500"
          fontSize="9"
        >
          koridor terbuka · lantai {floor}
        </text>

        {/* Fasilitas lantai */}
        {amenities.map((amenity) => (
          <g key={amenity.id}>
            <rect
              x={amenity.x}
              y={amenity.y}
              width={amenity.size}
              height={amenity.size}
              rx="9"
              className="fill-surface stroke-line"
              strokeWidth="1.5"
            />
            <g
              transform={`translate(${amenity.x + amenity.size / 2 - 11} ${
                amenity.y + 9
              })`}
              className="text-brand-700"
            >
              <AmenityIcon kind={amenity.kind} size={22} />
            </g>
            <text
              x={amenity.x + amenity.size / 2}
              y={amenity.y + amenity.size - 8}
              textAnchor="middle"
              className="fill-ink-700"
              fontSize={amenity.label.length > 12 ? 7 : 8.5}
              fontWeight="600"
            >
              {amenity.label}
            </text>
            <title>{amenity.label}</title>
          </g>
        ))}

        {/* Sayap gedung */}
        {wings.map((points) => (
          <polygon
            key={points}
            points={points}
            className="fill-cream-50 stroke-brand-900/25"
            strokeWidth="1.5"
            filter={`url(#${idPrefix}-shadow)`}
          />
        ))}

        {/* Ruangan */}
        {rooms.map((room) => {
          const selected = room.id === selectedId;

          return (
            <g
              key={room.id}
              role={interactive ? "button" : undefined}
              tabIndex={interactive ? 0 : undefined}
              aria-label={`Ruang ${room.code}, ${room.name}, kapasitas ${room.capacity}, ${statusLabels[room.status]}${selected ? ", dipilih" : ""}`}
              aria-pressed={interactive ? selected : undefined}
              onClick={interactive ? () => onSelect?.(room.id) : undefined}
              onKeyDown={
                interactive
                  ? (event) => handleKeyDown(event, room.id)
                  : undefined
              }
              className={cn(
                interactive && "cursor-pointer",
                "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-indigo-900",
              )}
            >
              <polygon
                points={room.points}
                strokeWidth="1.5"
                strokeDasharray={room.status === "off" ? "5 4" : undefined}
                className={cn(
                  fillClass[room.status],
                  "transition-colors duration-200",
                )}
              />

              {room.status === "pending" && (
                <polygon
                  points={room.points}
                  fill={`url(#${idPrefix}-dots)`}
                />
              )}
              {room.status === "booked" && (
                <polygon
                  points={room.points}
                  fill={`url(#${idPrefix}-hatch)`}
                />
              )}

              <text
                x={room.label.x}
                y={room.label.y - 6}
                textAnchor="middle"
                className="fill-brand-900 font-display"
                fontSize="18"
                fontWeight="700"
              >
                {room.code}
              </text>
              <text
                x={room.label.x}
                y={room.label.y + 11}
                textAnchor="middle"
                className="fill-ink-700"
                fontSize={room.name.length > 14 ? 9.5 : 11}
                fontWeight="600"
              >
                {room.name}
              </text>
              <text
                x={room.label.x}
                y={room.label.y + 25}
                textAnchor="middle"
                className="fill-ink-500"
                fontSize="9"
              >
                {room.capacity} orang
              </text>

              <StatusGlyph
                status={room.status}
                x={room.glyph.x}
                y={room.glyph.y}
              />

              {selected && (
                <>
                  <polygon
                    points={room.points}
                    fill="none"
                    className="stroke-indigo-900"
                    strokeWidth="3"
                  />
                  <text
                    x={room.label.x}
                    y={room.label.y + 39}
                    textAnchor="middle"
                    className="fill-indigo-900"
                    fontSize="8"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    DIPILIH
                  </text>
                </>
              )}
            </g>
          );
        })}

        <SiteContext />

        {/* Pintu masuk */}
        <g aria-hidden="true">
          <text
            x="380"
            y="96"
            textAnchor="middle"
            className="fill-ink-500"
            fontSize="9"
            letterSpacing="2"
          >
            PINTU UTARA
          </text>
          <path
            d="M380 102v14m-4-5 4 5 4-5"
            fill="none"
            className="stroke-ink-500"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          <text
            x="392"
            y="622"
            textAnchor="middle"
            className="fill-ink-500"
            fontSize="9"
            letterSpacing="2"
          >
            PINTU SELATAN
          </text>
          <path
            d="M392 610v-12m-4 5 4-5 4 5"
            fill="none"
            className="stroke-ink-500"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <g>
            <circle
              cx="466"
              cy="604"
              r="14"
              className="fill-surface stroke-line"
              strokeWidth="1.2"
            />
            <g transform="translate(455 593)" className="text-brand-700">
              <AmenityIcon kind="akses" size={22} />
            </g>
          </g>

          <text
            transform="rotate(-90 30 300)"
            x="30"
            y="300"
            textAnchor="middle"
            className="fill-ink-500"
            fontSize="9"
            letterSpacing="2"
          >
            PINTU BARAT
          </text>
          <text
            transform="rotate(90 674 300)"
            x="674"
            y="300"
            textAnchor="middle"
            className="fill-ink-500"
            fontSize="9"
            letterSpacing="2"
          >
            PINTU TIMUR
          </text>
        </g>
      </svg>
    </div>
  );
}
