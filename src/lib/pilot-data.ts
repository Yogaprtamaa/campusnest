export type RoomStatus = "empty" | "pending" | "booked" | "off";
export type Floor = 1 | 2 | 3;

export type Point = { x: number; y: number };

export type Room = {
  id: string;
  code: string;
  name: string;
  floor: Floor;
  capacity: number;
  facilities: string[];
  status: RoomStatus;
  /** Polygon ruangan pada viewBox denah. */
  points: string;
  /** Titik tengah untuk teks kode/nama. */
  label: Point;
  /** Titik penanda status. */
  glyph: Point;
};

export const building = {
  name: "Labtek V",
  subtitle: "Gedung Teknik Informatika",
  floors: [1, 2, 3] as const,
  slotLabel: "Kamis, 26 November 2026 · 10.00–12.00 WIB",
};

export const statusLabels: Record<RoomStatus, string> = {
  empty: "Kosong",
  pending: "Pending",
  booked: "Terisi",
  off: "Nonaktif",
};

/**
 * Denah disusun dari empat sayap bersudut mengelilingi atrium:
 * barat (aula/ruang besar), utara, timur, dan selatan.
 * Setiap sayap berisi sel paralelogram yang jadi slot ruangan.
 */
function slot(
  ax: number,
  ay: number,
  ux: number,
  uy: number,
  vx: number,
  vy: number,
) {
  const bx = ax + ux;
  const by = ay + uy;
  const cx = bx + vx;
  const cy = by + vy;
  const dx = ax + vx;
  const dy = ay + vy;

  return {
    points: `${ax},${ay} ${bx},${by} ${cx},${cy} ${dx},${dy}`,
    label: {
      x: ax + ux / 2 + vx * 0.46,
      y: ay + uy / 2 + vy * 0.46,
    },
    glyph: {
      x: ax + ux * 0.88 + vx * 0.28,
      y: ay + uy * 0.88 + vy * 0.28,
    },
  };
}

const slotsByFloor = [
  // Barat: satu blok besar, 236 dalam dan 140 lebar.
  slot(50, 168, 0, 236, 140, -36),
  // Utara: tiga sel menanjak ke kanan.
  ...[0, 1, 2].map((index) =>
    slot(222 + 105 * index, 148 - 14 * index, 105, -14, 20, 86),
  ),
  // Timur: tiga sel menurun, sedikit miring.
  ...[0, 1, 2].map((index) =>
    slot(578, 196 + 82 * index, 0, 82, 86, -18),
  ),
  // Selatan: tiga sel mendatar di bawah atrium.
  ...[0, 1, 2].map((index) =>
    slot(222 + 105 * index, 498 - 7 * index, 105, -7, 20, 82),
  ),
];

/** Garis luar tiap sayap, dipakai untuk bayangan dan dinding denah. */
export const wings = [
  "50,168 50,404 190,368 190,132",
  "222,148 537,106 557,192 242,234",
  "578,196 578,442 664,424 664,178",
  "222,498 537,477 557,559 242,580",
];

type RoomSeed = Omit<Room, "id" | "floor" | "points" | "label" | "glyph">;

const seeds: Record<Floor, RoomSeed[]> = {
  1: [
    {
      code: "1.01",
      name: "Aula Kecil",
      capacity: 80,
      facilities: ["Proyektor", "AC", "Sound system"],
      status: "booked",
    },
    {
      code: "1.02",
      name: "Ruang Kuliah",
      capacity: 48,
      facilities: ["Proyektor", "AC", "Papan tulis"],
      status: "empty",
    },
    {
      code: "1.03",
      name: "Sekretariat",
      capacity: 6,
      facilities: ["AC", "Wi-Fi", "Meja kerja"],
      status: "off",
    },
    {
      code: "1.04",
      name: "Ruang Rapat",
      capacity: 12,
      facilities: ["TV", "AC", "Papan tulis"],
      status: "pending",
    },
    {
      code: "1.05",
      name: "Ruang Diskusi",
      capacity: 8,
      facilities: ["Papan tulis", "Wi-Fi", "Stopkontak"],
      status: "empty",
    },
    {
      code: "1.06",
      name: "Lobi Baca",
      capacity: 20,
      facilities: ["Wi-Fi", "Stopkontak", "AC"],
      status: "empty",
    },
    {
      code: "1.07",
      name: "Ruang Sidang",
      capacity: 24,
      facilities: ["TV", "AC", "Sound system"],
      status: "empty",
    },
    {
      code: "1.08",
      name: "Layanan Akademik",
      capacity: 10,
      facilities: ["AC", "Wi-Fi", "Loket"],
      status: "pending",
    },
    {
      code: "1.09",
      name: "Ruang Server",
      capacity: 4,
      facilities: ["AC", "Rak server", "UPS"],
      status: "off",
    },
    {
      code: "1.10",
      name: "Gudang",
      capacity: 6,
      facilities: ["Rak barang", "AC"],
      status: "empty",
    },
  ],
  2: [
    {
      code: "2.01",
      name: "Ruang Kuliah",
      capacity: 48,
      facilities: ["Proyektor", "AC", "Papan tulis"],
      status: "empty",
    },
    {
      code: "2.02",
      name: "Ruang Kuliah",
      capacity: 40,
      facilities: ["Proyektor", "AC", "Wi-Fi"],
      status: "empty",
    },
    {
      code: "2.03",
      name: "Lab Basis Data",
      capacity: 32,
      facilities: ["AC", "Stopkontak", "Wi-Fi"],
      status: "pending",
    },
    {
      code: "2.04",
      name: "Ruang Rapat",
      capacity: 14,
      facilities: ["TV", "AC", "Papan tulis"],
      status: "booked",
    },
    {
      code: "2.05",
      name: "Ruang Diskusi",
      capacity: 10,
      facilities: ["Papan tulis", "Wi-Fi", "AC"],
      status: "empty",
    },
    {
      code: "2.06",
      name: "Ruang Arsip",
      capacity: 4,
      facilities: ["AC", "Lemari arsip"],
      status: "off",
    },
    {
      code: "2.07",
      name: "Lab Multimedia",
      capacity: 28,
      facilities: ["iMac", "AC", "Wi-Fi"],
      status: "empty",
    },
    {
      code: "2.08",
      name: "Ruang Dosen",
      capacity: 16,
      facilities: ["AC", "Meja kerja", "Wi-Fi"],
      status: "empty",
    },
    {
      code: "2.09",
      name: "Rapat Prodi",
      capacity: 12,
      facilities: ["TV", "AC", "Papan tulis"],
      status: "pending",
    },
    {
      code: "2.10",
      name: "Pantry",
      capacity: 8,
      facilities: ["Dispenser", "Microwave"],
      status: "empty",
    },
  ],
  3: [
    {
      code: "3.01",
      name: "Ruang Kuliah",
      capacity: 48,
      facilities: ["Proyektor", "AC", "Papan tulis"],
      status: "empty",
    },
    {
      code: "3.02",
      name: "Ruang Kuliah",
      capacity: 40,
      facilities: ["Proyektor", "AC", "Wi-Fi"],
      status: "booked",
    },
    {
      code: "3.03",
      name: "Lab Jaringan",
      capacity: 32,
      facilities: ["AC", "Stopkontak", "Wi-Fi"],
      status: "pending",
    },
    {
      code: "3.04",
      name: "Ruang Rapat",
      capacity: 16,
      facilities: ["TV", "AC", "Papan tulis"],
      status: "empty",
    },
    {
      code: "3.05",
      name: "Ruang Diskusi",
      capacity: 12,
      facilities: ["Papan tulis", "Wi-Fi", "AC"],
      status: "empty",
    },
    {
      code: "3.06",
      name: "Studio Kecil",
      capacity: 8,
      facilities: ["TV", "AC", "Tripod"],
      status: "off",
    },
    {
      code: "3.07",
      name: "Studio Besar",
      capacity: 18,
      facilities: ["Kamera", "Green screen", "AC"],
      status: "empty",
    },
    {
      code: "3.08",
      name: "Ruang Seminar",
      capacity: 40,
      facilities: ["Proyektor", "AC", "Sound system"],
      status: "empty",
    },
    {
      code: "3.09",
      name: "Lab AI",
      capacity: 24,
      facilities: ["GPU workstation", "AC", "Wi-Fi"],
      status: "pending",
    },
    {
      code: "3.10",
      name: "Ruang Transit",
      capacity: 6,
      facilities: ["Sofa", "AC"],
      status: "off",
    },
  ],
};

export const rooms: Room[] = ([1, 2, 3] as Floor[]).flatMap((floor) =>
  seeds[floor].map((seed, index) => {
    const geometry = slotsByFloor[index];

    return {
      ...seed,
      id: `r-${seed.code.replace(".", "-")}`,
      floor,
      points: geometry.points,
      label: geometry.label,
      glyph: geometry.glyph,
    };
  }),
);

export function roomsForFloor(floor: Floor): Room[] {
  return rooms.filter((room) => room.floor === floor);
}

export const amenityTypes = [
  "toilet",
  "lift",
  "stairs",
  "musala",
  "loket",
  "pantry",
  "akses",
] as const;

export type AmenityKind = (typeof amenityTypes)[number];

export const amenityLabels: Record<AmenityKind, string> = {
  toilet: "Toilet",
  lift: "Lift",
  stairs: "Tangga",
  musala: "Musala",
  loket: "Loket layanan",
  pantry: "Pantry",
  akses: "Aksesibilitas",
};

export type Amenity = {
  id: string;
  floor: Floor;
  kind: AmenityKind;
  label: string;
  x: number;
  y: number;
  size: number;
};

/**
 * Fasilitas diletakkan seperti inti bangunan sungguhan: tangga dan toilet
 * menempel di sisi barat atrium, lift + tangga darurat di sisi timur, dan
 * fasilitas publik (loket, musala, akses) dekat pintu masuk selatan.
 */
type AmenitySeed = {
  kind: AmenityKind;
  label: string;
  x: number;
  y: number;
  size?: number;
};

const coreWest: AmenitySeed[] = [
  { kind: "stairs", label: "Tangga", x: 206, y: 252 },
  { kind: "toilet", label: "Toilet pria", x: 206, y: 312 },
  { kind: "toilet", label: "Toilet wanita", x: 206, y: 372 },
];

const coreEast: AmenitySeed[] = [
  { kind: "lift", label: "Lift", x: 506, y: 252 },
  { kind: "stairs", label: "Tangga darurat", x: 506, y: 312 },
];

const amenitySeeds: Record<Floor, AmenitySeed[]> = {
  1: [
    ...coreWest,
    ...coreEast,
    { kind: "musala", label: "Musala", x: 506, y: 372 },
    { kind: "loket", label: "Loket layanan", x: 300, y: 404, size: 58 },
    { kind: "akses", label: "Akses lift", x: 366, y: 404, size: 58 },
  ],
  2: [
    ...coreWest,
    ...coreEast,
    { kind: "pantry", label: "Pantry", x: 506, y: 372 },
    { kind: "akses", label: "Akses lift", x: 356, y: 404, size: 58 },
  ],
  3: [
    ...coreWest,
    ...coreEast,
    { kind: "pantry", label: "Pantry", x: 506, y: 372 },
    { kind: "akses", label: "Akses lift", x: 356, y: 404, size: 58 },
  ],
};

export const amenities: Amenity[] = ([1, 2, 3] as Floor[]).flatMap((floor) =>
  amenitySeeds[floor].map((seed, index) => ({
    id: `a-${floor}-${seed.kind}-${index}`,
    floor,
    kind: seed.kind,
    label: seed.label,
    x: seed.x,
    y: seed.y,
    size: seed.size ?? 52,
  })),
);

export function amenitiesForFloor(floor: Floor): Amenity[] {
  return amenities.filter((amenity) => amenity.floor === floor);
}

export function amenityKindsForFloor(floor: Floor): AmenityKind[] {
  const kinds = new Set(amenitiesForFloor(floor).map((item) => item.kind));
  return amenityTypes.filter((kind) => kinds.has(kind));
}
