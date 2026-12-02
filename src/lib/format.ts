const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  return idrFormatter.format(amount);
}

export function formatNumberId(value: number): string {
  return new Intl.NumberFormat("id-ID").format(value);
}
