import type { Metadata } from "next";
import { SellClient } from "@/components/sell-client";

export const metadata: Metadata = {
  title: "Jual / Tukar Tambah",
  description:
    "Ajukan penjualan langsung atau tukar tambah laptop, smartphone, audio, dan monitor bekas berkualitas ke Kyy Store.",
};

export default function SellPage() {
  return <SellClient />;
}
