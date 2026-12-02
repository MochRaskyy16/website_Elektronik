"use client";

import React, { useState, useSyncExternalStore } from "react";
import {
  CheckCircle2,
  ClipboardList,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES, type ProductCategory } from "@/data/products";
import { formatRupiah } from "@/lib/format";
import { createLocalStore } from "@/lib/local-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

type TransactionType = "Jual Putus" | "Tukar Tambah";

interface SellSubmission {
  id: string;
  transactionType: TransactionType;
  category: ProductCategory;
  brandModel: string;
  targetDevice?: string;
  condition: string;
  completeness: string;
  askingPrice: number;
  whatsapp: string;
  notes: string;
  createdAt: string;
  status: "Menunggu Verifikasi" | "Dalam Penilaian Teknisi";
  isSample?: boolean;
}

interface SellFormState {
  transactionType: TransactionType;
  category: ProductCategory | "";
  brandModel: string;
  targetDevice: string;
  condition: string;
  completeness: string;
  askingPrice: string;
  whatsapp: string;
  notes: string;
}

type SellFormErrors = Partial<Record<keyof SellFormState, string>>;

const STORAGE_KEY = "kyy-store-sell-submissions-v1";

const INITIAL_SAMPLES: SellSubmission[] = [
  {
    id: "SELL-2601",
    transactionType: "Tukar Tambah",
    category: "Laptop",
    brandModel: "Apple MacBook Air M2 8GB / 256GB",
    targetDevice: "Apple MacBook Pro 14 M3 Pro",
    condition: "Mulus Seperti Baru (95-99%)",
    completeness: "Fullset (Box + Charger Original)",
    askingPrice: 12500000,
    whatsapp: "0812****4820",
    notes: "Battery health 95%, cycle count 48, garansi iBox masih aktif.",
    createdAt: "Hari ini, 14:15 WIB",
    status: "Dalam Penilaian Teknisi",
    isSample: true,
  },
  {
    id: "SELL-2600",
    transactionType: "Jual Putus",
    category: "Monitor",
    brandModel: "Dell UltraSharp U2720Q 27\" 4K",
    condition: "Pemakaian Wajar (85-94%)",
    completeness: "Unit + Kabel Power + USB-C",
    askingPrice: 4800000,
    whatsapp: "0856****9102",
    notes: "Panel bersih tanpa dead pixel, pemakaian studio desain.",
    createdAt: "Hari ini, 11:05 WIB",
    status: "Menunggu Verifikasi",
    isSample: true,
  },
];

const CONDITION_OPTIONS = [
  "Mulus Seperti Baru (95-99%)",
  "Pemakaian Wajar (85-94%)",
  "Ada Minus Ringan / Perlu Pengecekan",
];

const COMPLETENESS_OPTIONS = [
  "Fullset (Box + Charger Original)",
  "Unit + Charger Original",
  "Unit + Kabel Power + USB-C",
  "Unit Saja (Batangan)",
];

const INITIAL_FORM: SellFormState = {
  transactionType: "Jual Putus",
  category: "",
  brandModel: "",
  targetDevice: "",
  condition: "",
  completeness: "",
  askingPrice: "",
  whatsapp: "",
  notes: "",
};

const sellStore = createLocalStore<SellSubmission[]>(
  STORAGE_KEY,
  INITIAL_SAMPLES,
  (parsed): parsed is SellSubmission[] =>
    Array.isArray(parsed) && parsed.length > 0
);

export function SellClient() {
  const [form, setForm] = useState<SellFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<SellFormErrors>({});
  const submissions = useSyncExternalStore(
    sellStore.subscribe,
    sellStore.getSnapshot,
    sellStore.getServerSnapshot
  );

  const updateField = <K extends keyof SellFormState>(
    key: K,
    value: SellFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const parsedPrice = Number(form.askingPrice.replace(/\D/g, "")) || 0;

  const validate = (): boolean => {
    const nextErrors: SellFormErrors = {};

    if (!form.category) {
      nextErrors.category = "Pilih kategori perangkat.";
    }
    if (form.brandModel.trim().length < 4) {
      nextErrors.brandModel = "Masukkan merek dan tipe perangkat secara lengkap.";
    }
    if (
      form.transactionType === "Tukar Tambah" &&
      form.targetDevice.trim().length < 3
    ) {
      nextErrors.targetDevice =
        "Sebutkan unit Kyy Store yang Anda incar untuk tukar tambah.";
    }
    if (!form.condition) {
      nextErrors.condition = "Pilih kondisi fisik barang.";
    }
    if (!form.completeness) {
      nextErrors.completeness = "Pilih kelengkapan paket penjualan.";
    }
    if (parsedPrice < 100000) {
      nextErrors.askingPrice = "Masukkan harga penawaran minimal Rp 100.000.";
    }
    const phoneDigits = form.whatsapp.replace(/\D/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
      nextErrors.whatsapp = "Masukkan nomor WhatsApp aktif (9-15 digit).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Mohon periksa kembali kolom formulir pengajuan Anda.");
      return;
    }

    const timeLabel = new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    const newSubmission: SellSubmission = {
      id: `SELL-${Math.floor(2602 + Math.random() * 700)}`,
      transactionType: form.transactionType,
      category: form.category as ProductCategory,
      brandModel: form.brandModel.trim(),
      targetDevice:
        form.transactionType === "Tukar Tambah"
          ? form.targetDevice.trim()
          : undefined,
      condition: form.condition,
      completeness: form.completeness,
      askingPrice: parsedPrice,
      whatsapp: form.whatsapp.trim(),
      notes:
        form.notes.trim() || "Tidak ada catatan tambahan.",
      createdAt: `Baru saja, ${timeLabel} WIB`,
      status: "Menunggu Verifikasi",
    };

    sellStore.setValue((prev) => [newSubmission, ...prev]);
    setForm((prev) => ({
      ...INITIAL_FORM,
      transactionType: prev.transactionType,
    }));

    toast.success("Pengajuan berhasil dikirim", {
      description: `${newSubmission.brandModel} (${newSubmission.transactionType}) masuk dalam antrean penilaian.`,
    });
  };

  const handleRemoveSubmission = (id: string) => {
    sellStore.setValue((prev) => prev.filter((item) => item.id !== id));
    toast.info("Pengajuan dihapus dari daftar.");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
          <RefreshCw className="size-3.5 text-blue-600" />
          <span>Layanan Jual Beli & Trade-In Resmi</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Jual Barang / Tukar Tambah Elektronik
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
          Ajukan penawaran laptop, smartphone, audio, atau monitor Anda ke Kyy Store. Dapatkan estimasi harga transparan atau tukar langsung dengan unit di katalog kami.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <Card>
            <CardHeader className="border-b border-slate-200 pb-4">
              <CardTitle className="text-base">Formulir Pengajuan Unit</CardTitle>
              <CardDescription>
                Isi detail kondisi dan harga penawaran agar tim teknisi kami dapat memproses lebih cepat.
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-5">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Transaction Type Tabs */}
                <div className="space-y-2">
                  <Label>Jenis Transaksi</Label>
                  <Tabs
                    value={form.transactionType}
                    onValueChange={(val) =>
                      updateField("transactionType", val as TransactionType)
                    }
                  >
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="Jual Putus">Jual Putus</TabsTrigger>
                      <TabsTrigger value="Tukar Tambah">Tukar Tambah</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-category">Kategori Perangkat</Label>
                    <Select
                      value={form.category}
                      onValueChange={(val) =>
                        updateField("category", val as ProductCategory)
                      }
                    >
                      <SelectTrigger id="sell-category">
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat.name} value={cat.name}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.category && (
                      <p className="text-xs text-red-600">{errors.category}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="sell-brand">Merek & Tipe Lengkap</Label>
                    <Input
                      id="sell-brand"
                      value={form.brandModel}
                      onChange={(e) =>
                        updateField("brandModel", e.target.value)
                      }
                      placeholder="Contoh: iPhone 14 Pro 256GB iBox"
                      aria-invalid={Boolean(errors.brandModel)}
                    />
                    {errors.brandModel && (
                      <p className="text-xs text-red-600">{errors.brandModel}</p>
                    )}
                  </div>
                </div>

                {form.transactionType === "Tukar Tambah" && (
                  <div className="space-y-1.5 rounded-md border border-blue-200 bg-blue-50/60 p-3.5">
                    <Label htmlFor="sell-target">
                      Unit Kyy Store yang Diinginkan
                    </Label>
                    <Input
                      id="sell-target"
                      value={form.targetDevice}
                      onChange={(e) =>
                        updateField("targetDevice", e.target.value)
                      }
                      placeholder="Contoh: Apple MacBook Pro 14 M3 Pro"
                      aria-invalid={Boolean(errors.targetDevice)}
                    />
                    {errors.targetDevice && (
                      <p className="text-xs text-red-600">
                        {errors.targetDevice}
                      </p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-condition">Kondisi Fisik</Label>
                    <Select
                      value={form.condition}
                      onValueChange={(val) => updateField("condition", val)}
                    >
                      <SelectTrigger id="sell-condition">
                        <SelectValue placeholder="Pilih kondisi fisik" />
                      </SelectTrigger>
                      <SelectContent>
                        {CONDITION_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.condition && (
                      <p className="text-xs text-red-600">{errors.condition}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="sell-completeness">Kelengkapan</Label>
                    <Select
                      value={form.completeness}
                      onValueChange={(val) => updateField("completeness", val)}
                    >
                      <SelectTrigger id="sell-completeness">
                        <SelectValue placeholder="Pilih kelengkapan" />
                      </SelectTrigger>
                      <SelectContent>
                        {COMPLETENESS_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.completeness && (
                      <p className="text-xs text-red-600">
                        {errors.completeness}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="sell-price">Harga Penawaran (Rp)</Label>
                    <Input
                      id="sell-price"
                      inputMode="numeric"
                      value={form.askingPrice}
                      onChange={(e) =>
                        updateField("askingPrice", e.target.value)
                      }
                      placeholder="Contoh: 12500000"
                      aria-invalid={Boolean(errors.askingPrice)}
                    />
                    {parsedPrice > 0 && (
                      <p className="text-xs font-medium text-blue-700 tabular-nums">
                        Estimasi: {formatRupiah(parsedPrice)}
                      </p>
                    )}
                    {errors.askingPrice && (
                      <p className="text-xs text-red-600">
                        {errors.askingPrice}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="sell-whatsapp">Kontak WhatsApp Aktif</Label>
                    <Input
                      id="sell-whatsapp"
                      type="tel"
                      value={form.whatsapp}
                      onChange={(e) => updateField("whatsapp", e.target.value)}
                      placeholder="081234567890"
                      aria-invalid={Boolean(errors.whatsapp)}
                    />
                    {errors.whatsapp && (
                      <p className="text-xs text-red-600">{errors.whatsapp}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="sell-notes">
                    Catatan Kondisi & Riwayat Pemakaian (Opsional)
                  </Label>
                  <Textarea
                    id="sell-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    placeholder="Contoh: Battery health 92%, garansi resmi masih aktif 6 bulan, tidak ada dent."
                  />
                </div>

                <Button type="submit" variant="accent" size="lg" className="w-full">
                  Kirim Pengajuan Penjualan
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Info & Live Submission Queue */}
        <div className="space-y-6 lg:col-span-5">
          <Card className="bg-slate-900 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base text-white">
                <ShieldCheck className="size-4 text-blue-400" />
                Proses Penilaian Cepat
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs leading-relaxed text-slate-300">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-blue-400" />
                <p>
                  Tim kurasi meninjau spesifikasi dan harga penawaran dalam waktu maksimal 2 jam kerja melalui WhatsApp.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-blue-400" />
                <p>
                  Pengecekan fisik unit dilakukan di gerai Kyy Store atau melalui layanan kurir penjemputan terjadwal.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-blue-400" />
                <p>
                  Dana jual putus dicairkan langsung melalui transfer bank setelah unit lolos inspeksi.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b border-slate-200 pb-4">
              <CardTitle className="flex items-center justify-between text-base">
                <span className="flex items-center gap-2">
                  <ClipboardList className="size-4 text-blue-600" />
                  Daftar Pengajuan Masuk
                </span>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {submissions.length} unit
                </span>
              </CardTitle>
              <CardDescription>
                Riwayat pengajuan jual putus dan tukar tambah di perangkat Anda.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3 pt-4">
              {submissions.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  Belum ada pengajuan pada daftar saat ini.
                </p>
              ) : (
                submissions.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-md border border-slate-200 bg-slate-50/70 p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge
                          variant={
                            item.transactionType === "Tukar Tambah"
                              ? "accent"
                              : "secondary"
                          }
                        >
                          {item.transactionType}
                        </Badge>
                        <span className="text-[11px] font-medium text-slate-500">
                          {item.category}
                        </span>
                      </div>
                      {!item.isSample && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSubmission(item.id)}
                          aria-label={`Hapus pengajuan ${item.brandModel}`}
                          className="rounded p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      )}
                    </div>

                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {item.brandModel}
                    </p>
                    {item.targetDevice && (
                      <p className="mt-0.5 text-xs text-blue-700">
                        Target tukar: {item.targetDevice}
                      </p>
                    )}

                    <p className="mt-1 text-xs text-slate-600">
                      {item.condition} &middot; {item.completeness}
                    </p>

                    <Separator className="my-2.5" />

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-900 tabular-nums">
                        {formatRupiah(item.askingPrice)}
                      </span>
                      <span className="text-slate-500">{item.status}</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
