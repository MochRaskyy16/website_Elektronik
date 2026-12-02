"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  FileText,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { useCart, type CartItem } from "@/context/cart-context";
import { formatRupiah } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const COURIER_OPTIONS = [
  {
    id: "jne-yes",
    name: "JNE YES + Asuransi Elektronik",
    eta: "Estimasi 1-2 hari kerja",
    fee: 45000,
  },
  {
    id: "sicepat-reg",
    name: "SiCepat REG + Packing Kayu",
    eta: "Estimasi 2-4 hari kerja",
    fee: 25000,
  },
  {
    id: "instant",
    name: "Kurir Instan Jabodetabek",
    eta: "Tiba di hari yang sama",
    fee: 35000,
  },
  {
    id: "pickup",
    name: "Ambil Langsung di Toko Kyy Store",
    eta: "Siap diambil dalam 2 jam",
    fee: 0,
  },
] as const;

const PAYMENT_OPTIONS = [
  { id: "bca-va", label: "Transfer Bank BCA (Virtual Account)" },
  { id: "mandiri-va", label: "Transfer Bank Mandiri (Virtual Account)" },
  { id: "qris", label: "QRIS / E-Wallet Instan" },
  { id: "cc-0", label: "Kartu Kredit (Cicilan 0%)" },
  { id: "cod-store", label: "Bayar di Toko (Khusus Ambil Langsung)" },
] as const;

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  postalCode: string;
  address: string;
  courierId: string;
  paymentId: string;
}

type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

interface CompletedOrder {
  invoiceNumber: string;
  createdAt: string;
  buyer: CheckoutForm;
  courierName: string;
  shippingFee: number;
  paymentLabel: string;
  items: CartItem[];
  subtotal: number;
  total: number;
}

function generateInvoiceNumber(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `INV-KYY-${y}${m}${d}-${suffix}`;
}

export function CheckoutClient() {
  const { items, subtotal, totalItems, isHydrated, clearCart } = useCart();

  const [form, setForm] = useState<CheckoutForm>({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    postalCode: "",
    address: "",
    courierId: "jne-yes",
    paymentId: "bca-va",
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);

  const selectedCourier =
    COURIER_OPTIONS.find((c) => c.id === form.courierId) ?? COURIER_OPTIONS[0];
  const selectedPayment =
    PAYMENT_OPTIONS.find((p) => p.id === form.paymentId) ?? PAYMENT_OPTIONS[0];
  const grandTotal = subtotal + selectedCourier.fee;

  const updateField = <K extends keyof CheckoutForm>(
    key: K,
    value: CheckoutForm[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: CheckoutErrors = {};

    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = "Nama lengkap minimal 3 karakter.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Masukkan alamat email yang valid.";
    }
    const digitsOnly = form.phone.replace(/\D/g, "");
    if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      nextErrors.phone = "Nomor telepon/WhatsApp harus 9 hingga 15 digit.";
    }
    if (form.city.trim().length < 3) {
      nextErrors.city = "Masukkan nama kota atau kabupaten tujuan.";
    }
    if (!/^\d{5}$/.test(form.postalCode.trim())) {
      nextErrors.postalCode = "Kode pos harus terdiri dari 5 digit angka.";
    }
    if (form.address.trim().length < 10) {
      nextErrors.address =
        "Alamat pengiriman minimal 10 karakter (jalan, nomor, kecamatan).";
    }
    if (!form.courierId) {
      nextErrors.courierId = "Pilih kurir pengiriman.";
    }
    if (!form.paymentId) {
      nextErrors.paymentId = "Pilih metode pembayaran.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      toast.error("Keranjang belanja Anda masih kosong.");
      return;
    }

    if (!validate()) {
      toast.error("Mohon lengkapi seluruh data pengiriman dengan benar.");
      return;
    }

    const order: CompletedOrder = {
      invoiceNumber: generateInvoiceNumber(),
      createdAt: new Intl.DateTimeFormat("id-ID", {
        dateStyle: "long",
        timeStyle: "short",
      }).format(new Date()),
      buyer: { ...form },
      courierName: selectedCourier.name,
      shippingFee: selectedCourier.fee,
      paymentLabel: selectedPayment.label,
      items: items.map((item) => ({ ...item })),
      subtotal,
      total: grandTotal,
    };

    setCompletedOrder(order);
    setModalOpen(true);
    clearCart();
    toast.success("Pesanan berhasil dibuat", {
      description: `Nomor Invoice: ${order.invoiceNumber}`,
    });
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-8 w-52 rounded bg-slate-200" />
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="h-96 rounded-lg border border-slate-200 bg-white lg:col-span-7" />
          <div className="h-80 rounded-lg border border-slate-200 bg-white lg:col-span-5" />
        </div>
      </div>
    );
  }

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-slate-200 bg-slate-50/70">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">
                    Pesanan Dikonfirmasi
                  </CardTitle>
                  <CardDescription>{completedOrder.createdAt}</CardDescription>
                </div>
              </div>
              <Badge variant="accent" className="font-mono text-xs">
                {completedOrder.invoiceNumber}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 pt-6">
            <div className="grid grid-cols-1 gap-4 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Penerima & Alamat
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {completedOrder.buyer.fullName}
                </p>
                <p className="text-slate-600">{completedOrder.buyer.phone}</p>
                <p className="text-slate-600">{completedOrder.buyer.email}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {completedOrder.buyer.address}, {completedOrder.buyer.city}{" "}
                  {completedOrder.buyer.postalCode}
                </p>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Kurir Pengiriman
                  </p>
                  <p className="mt-0.5 font-medium text-slate-900">
                    {completedOrder.courierName}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Metode Pembayaran
                  </p>
                  <p className="mt-0.5 font-medium text-slate-900">
                    {completedOrder.paymentLabel}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 uppercase">
                Rincian Produk
              </p>
              <div className="divide-y divide-slate-200 rounded-md border border-slate-200">
                {completedOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex items-center justify-between gap-4 p-3.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">
                        {item.variantName} &middot; {item.quantity} unit
                      </p>
                    </div>
                    <p className="shrink-0 font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal Produk</span>
                <span className="tabular-nums">
                  {formatRupiah(completedOrder.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Biaya Pengiriman</span>
                <span className="tabular-nums">
                  {completedOrder.shippingFee === 0
                    ? "Gratis"
                    : formatRupiah(completedOrder.shippingFee)}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between pt-1 text-base font-bold text-slate-900">
                <span>Total Pembayaran</span>
                <span className="tabular-nums">
                  {formatRupiah(completedOrder.total)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild variant="accent">
                <Link href="/products">Lanjut Belanja</Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => window.print()}
              >
                <Printer className="size-4" />
                Cetak Invoice
              </Button>
            </div>
          </CardContent>
        </Card>

        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent>
            <DialogHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="size-5" />
              </div>
              <DialogTitle>Pesanan Berhasil Dibuat</DialogTitle>
              <DialogDescription>
                Terima kasih telah berbelanja di Kyy Store. Pesanan Anda sedang diproses untuk verifikasi dan pengemasan.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-2.5 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Nomor Invoice</span>
                <span className="font-mono font-semibold text-slate-900">
                  {completedOrder.invoiceNumber}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Metode Bayar</span>
                <span className="font-medium text-slate-900">
                  {completedOrder.paymentLabel}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>Total Tagihan</span>
                <span className="tabular-nums">
                  {formatRupiah(completedOrder.total)}
                </span>
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalOpen(false)}
              >
                Lihat Detail Invoice
              </Button>
              <Button asChild variant="accent">
                <Link href="/products">Kembali ke Katalog</Link>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="px-6 py-14 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-400">
            <ShoppingBag className="size-6" />
          </div>
          <h1 className="text-lg font-bold text-slate-900">
            Keranjang Belanja Kosong
          </h1>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            Tambahkan perangkat elektronik yang ingin Anda beli ke keranjang terlebih dahulu sebelum melakukan checkout.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button asChild variant="accent">
              <Link href="/products">Lihat Katalog Produk</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Ke Beranda</Link>
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div>
          <Link
            href="/products"
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="size-3.5" />
            Kembali ke Katalog
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Checkout Pesanan
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <ShieldCheck className="size-4 text-blue-600" />
          <span>Transaksi terlindungi garansi unit Kyy Store</span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Left: Shipping & Payment Form */}
        <div className="space-y-6 lg:col-span-7">
          <Card>
            <CardHeader className="border-b border-slate-200 pb-4">
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="size-4 text-blue-600" />
                Data Pembeli & Alamat Pengiriman
              </CardTitle>
              <CardDescription>
                Pastikan nomor WhatsApp dan alamat lengkap aktif untuk koordinasi pengiriman.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="fullName">Nama Lengkap</Label>
                  <Input
                    id="fullName"
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    placeholder="Contoh: Risky Alfarizzi"
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="phone">Nomor WhatsApp / HP</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="081234567890"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email">Alamat Email (untuk Invoice)</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="nama@domain.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <p className="text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="city">Kota / Kabupaten</Label>
                  <Input
                    id="city"
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    placeholder="Contoh: Jakarta Selatan"
                    aria-invalid={Boolean(errors.city)}
                  />
                  {errors.city && (
                    <p className="text-xs text-red-600">{errors.city}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="postalCode">Kode Pos</Label>
                  <Input
                    id="postalCode"
                    inputMode="numeric"
                    maxLength={5}
                    value={form.postalCode}
                    onChange={(e) => updateField("postalCode", e.target.value)}
                    placeholder="12345"
                    aria-invalid={Boolean(errors.postalCode)}
                  />
                  {errors.postalCode && (
                    <p className="text-xs text-red-600">{errors.postalCode}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="address">Alamat Lengkap</Label>
                <Textarea
                  id="address"
                  rows={3}
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="Nama jalan, nomor rumah/gedung, RT/RW, kecamatan, dan patokan lokasi"
                  aria-invalid={Boolean(errors.address)}
                />
                {errors.address && (
                  <p className="text-xs text-red-600">{errors.address}</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b border-slate-200 pb-4">
              <CardTitle className="flex items-center gap-2 text-base">
                <Truck className="size-4 text-blue-600" />
                Pengiriman & Pembayaran
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              <div className="space-y-1.5">
                <Label htmlFor="courier">Layanan Kurir</Label>
                <Select
                  value={form.courierId}
                  onValueChange={(val) => updateField("courierId", val)}
                >
                  <SelectTrigger id="courier">
                    <SelectValue placeholder="Pilih kurir pengiriman" />
                  </SelectTrigger>
                  <SelectContent>
                    {COURIER_OPTIONS.map((courier) => (
                      <SelectItem key={courier.id} value={courier.id}>
                        {courier.name} —{" "}
                        {courier.fee === 0
                          ? "Gratis"
                          : formatRupiah(courier.fee)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-slate-500">{selectedCourier.eta}</p>
                {errors.courierId && (
                  <p className="text-xs text-red-600">{errors.courierId}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="payment">Metode Pembayaran</Label>
                <Select
                  value={form.paymentId}
                  onValueChange={(val) => updateField("paymentId", val)}
                >
                  <SelectTrigger id="payment">
                    <SelectValue placeholder="Pilih metode pembayaran" />
                  </SelectTrigger>
                  <SelectContent>
                    {PAYMENT_OPTIONS.map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.paymentId && (
                  <p className="text-xs text-red-600">{errors.paymentId}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <Card className="sticky top-24">
            <CardHeader className="border-b border-slate-200 pb-4">
              <CardTitle className="flex items-center justify-between text-base">
                <span>Ringkasan Pesanan</span>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {totalItems} unit
                </span>
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4 pt-5">
              <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50/70 p-2.5"
                  >
                    <div className="relative size-14 shrink-0 overflow-hidden rounded border border-slate-200 bg-white">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="56px"
                        unoptimized={item.image.endsWith(".svg")}
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-medium text-slate-900">
                        {item.name}
                      </p>
                      <p className="line-clamp-1 text-xs text-slate-500">
                        {item.variantName} &middot; {item.quantity}x
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-slate-900 tabular-nums">
                      {formatRupiah(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal ({totalItems} item)</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Ongkos Kirim ({selectedCourier.name.split(" ")[0]})</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {selectedCourier.fee === 0
                      ? "Gratis"
                      : formatRupiah(selectedCourier.fee)}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between pt-1 text-base font-bold text-slate-900">
                  <span>Total Tagihan</span>
                  <span className="tabular-nums">{formatRupiah(grandTotal)}</span>
                </div>
              </div>

              <Button type="submit" variant="accent" size="lg" className="w-full">
                <CreditCard className="size-4" />
                Buat Pesanan Sekarang
              </Button>

              <p className="text-center text-xs text-slate-500">
                Invoice dan instruksi pembayaran akan dibuat secara otomatis setelah Anda menekan tombol di atas.
              </p>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}
