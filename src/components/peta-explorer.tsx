"use client";

import { useMemo, useState } from "react";
import { Search, Users } from "lucide-react";
import { FacilityLegend, FloorPlan } from "@/components/floor-plan";
import { StatusChip } from "@/components/status-chip";
import { StatusLegend } from "@/components/status-legend";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  amenityKindsForFloor,
  building,
  rooms,
  roomsForFloor,
  type Floor,
  type Room,
} from "@/lib/pilot-data";

const floors: Floor[] = [1, 2, 3];

export function PetaExplorer() {
  const [floor, setFloor] = useState<Floor>(3);
  const [query, setQuery] = useState("");
  const [minCapacity, setMinCapacity] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>("r-3-02");

  const floorRooms = useMemo(() => roomsForFloor(floor), [floor]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return floorRooms.filter((room) => {
      const matchesText =
        needle.length === 0 ||
        room.code.toLowerCase().includes(needle) ||
        room.name.toLowerCase().includes(needle);

      return matchesText && room.capacity >= minCapacity;
    });
  }, [floorRooms, query, minCapacity]);

  const selected = rooms.find((room) => room.id === selectedId) ?? null;

  function changeFloor(next: Floor) {
    setFloor(next);
    const first = roomsForFloor(next)[0];
    setSelectedId(first ? first.id : null);
  }

  function resetFilters() {
    setQuery("");
    setMinCapacity(0);
  }

  return (
    <div className="pb-4">
      <p className="type-eyebrow text-brand-700">Labtek V · Data demo</p>
      <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="type-h1 text-ink-900">
            Peta dan ketersediaan ruangan
          </h1>
          <p className="type-body mt-2 max-w-2xl text-ink-500">
            Pilih lantai, cari kode ruangan, lalu klik ruangan di peta. Status
            mengikuti slot {building.slotLabel}.
          </p>
        </div>
        <span className="rounded-pill bg-sun-100 px-3 py-1.5 text-xs font-semibold text-brand-900">
          Data demo sintetis
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <section aria-labelledby="peta-heading">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="peta-heading" className="type-h3 text-brand-900">
              Peta lantai {floor}
            </h2>
            <div
              role="group"
              aria-label="Pilih lantai"
              className="grid w-full grid-cols-3 rounded-pill border-2 border-brand-600 p-1 sm:inline-flex sm:w-auto"
            >
              {floors.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => changeFloor(item)}
                  aria-pressed={floor === item}
                  className={cn(
                    "min-h-11 min-w-12 rounded-pill px-3 text-sm font-semibold tabular-nums transition-colors",
                    floor === item
                      ? "bg-brand-600 text-white"
                      : "text-brand-600 hover:bg-brand-100",
                  )}
                >
                  Lt {item}
                </button>
              ))}
            </div>
          </div>

          <div className="card-soft mt-3 p-3 sm:p-4">
            <div className="rounded-lg bg-surface-soft p-2">
              <FloorPlan
                rooms={floorRooms}
                floor={floor}
                selectedId={selectedId}
                onSelect={setSelectedId}
                idPrefix={`peta-${floor}`}
              />
            </div>
            <div className="mt-3">
              <StatusLegend />
              <div className="mt-3 border-t border-line pt-3">
                <p className="type-eyebrow text-brand-700">
                  Fasilitas lantai {floor}
                </p>
                <FacilityLegend
                  kinds={amenityKindsForFloor(floor)}
                  className="mt-2"
                />
              </div>
            </div>
          </div>

          {selected && <RoomDetail room={selected} />}
        </section>

        <section id="daftar" aria-labelledby="daftar-heading" className="scroll-mt-20">
          <h2 id="daftar-heading" className="type-h3 text-brand-900">
            Daftar ruangan
          </h2>

          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="mt-3 space-y-3"
          >
            <div>
              <label
                htmlFor="cari-ruangan"
                className="mb-1 block text-sm font-semibold text-brand-900"
              >
                Cari nama atau kode ruangan
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-500"
                  aria-hidden="true"
                />
                <input
                  id="cari-ruangan"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Contoh: 3.02 atau lab"
                  className="h-12 w-full rounded-md border-2 border-line bg-surface pr-3 pl-10 text-base text-ink-700 placeholder:text-ink-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="kapasitas-minimal"
                className="mb-1 block text-sm font-semibold text-brand-900"
              >
                Kapasitas minimal
              </label>
              <select
                id="kapasitas-minimal"
                value={minCapacity}
                onChange={(event) => setMinCapacity(Number(event.target.value))}
                className="h-12 w-full rounded-md border-2 border-line bg-surface px-3 text-base text-ink-700"
              >
                <option value={0}>Semua kapasitas</option>
                <option value={10}>10 orang atau lebih</option>
                <option value={20}>20 orang atau lebih</option>
                <option value={40}>40 orang atau lebih</option>
              </select>
            </div>
          </form>

          <p className="mt-4 text-sm text-ink-500" aria-live="polite">
            {filtered.length} dari {floorRooms.length} ruangan di lantai {floor}.
          </p>

          {filtered.length === 0 ? (
            <div className="card-soft mt-2 border-dashed border-ink-500/40 p-6 text-center">
              <p className="font-display text-lg font-bold text-ink-900">
                Tidak ada ruangan yang cocok.
              </p>
              <p className="mt-1 text-sm text-ink-500">
                Coba kata kunci lain atau longgarkan kapasitas minimal.
              </p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="mt-4"
                onClick={resetFilters}
              >
                Hapus filter
              </Button>
            </div>
          ) : (
            <ul className="card-soft mt-2 divide-y divide-line overflow-hidden">
              {filtered.map((room) => {
                const active = room.id === selectedId;

                return (
                  <li key={room.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(room.id)}
                      aria-pressed={active}
                      className={cn(
                        "flex w-full flex-col gap-2 px-4 py-3 text-left transition-colors",
                        active
                          ? "border-l-4 border-brand-600 bg-brand-100/50 pl-3"
                          : "hover:bg-mist-50",
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-base font-bold tabular-nums text-ink-900">
                            {room.code}
                          </p>
                          <p className="text-sm text-ink-700">{room.name}</p>
                        </div>
                        <StatusChip status={room.status} />
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
                        <span className="inline-flex items-center gap-1">
                          <Users className="size-3.5" aria-hidden="true" />
                          {room.capacity} orang
                        </span>
                        {room.facilities.slice(0, 3).map((facility) => (
                          <span
                            key={facility}
                            className="rounded-pill bg-mist-50 px-2 py-0.5"
                          >
                            {facility}
                          </span>
                        ))}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function RoomDetail({ room }: { room: Room }) {
  return (
    <div className="card-soft mt-4 border-l-4 border-lilac-500 p-4 sm:p-5">
      <p className="type-eyebrow text-lilac-600">Ruangan dipilih</p>
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <h3 className="type-h3 text-ink-900">
          {room.code} · {room.name}
        </h3>
        <StatusChip status={room.status} />
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-ink-500">Lantai</dt>
          <dd className="font-semibold tabular-nums text-ink-900">
            {room.floor}
          </dd>
        </div>
        <div>
          <dt className="text-ink-500">Kapasitas</dt>
          <dd className="font-semibold tabular-nums text-ink-900">
            {room.capacity} orang
          </dd>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <dt className="text-ink-500">Fasilitas</dt>
          <dd className="font-semibold text-ink-900">
            {room.facilities.join(", ")}
          </dd>
        </div>
      </dl>

      <p className="mt-3 text-sm text-ink-500">
        Status untuk slot 10.00–12.00 WIB. Pengajuan yang bentrok akan ditolak
        database saat alur booking aktif.
      </p>
    </div>
  );
}
