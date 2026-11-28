import type { Metadata } from "next";
import { PetaExplorer } from "@/components/peta-explorer";

export const metadata: Metadata = {
  title: "Peta Labtek V",
  description:
    "Peta interaktif Labtek V lantai 1–3 dengan status ruangan per slot waktu.",
};

export default function PetaPage() {
  return <PetaExplorer />;
}
