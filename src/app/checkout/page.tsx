import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout-client";

export const metadata: Metadata = {
  title: "Checkout Pesanan",
  description:
    "Lengkapi alamat pengiriman, kurir, dan metode pembayaran untuk menyelesaikan pembelian di Kyy Store.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
