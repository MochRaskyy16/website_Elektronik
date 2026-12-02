export type ProductCategory =
  | "Laptop"
  | "Smartphone"
  | "Audio"
  | "Monitor"
  | "Aksesoris & Komponen";

export type ProductCondition = "Baru" | "Second";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  priceOffset?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  condition: ProductCondition;
  conditionNote: string;
  price: number;
  stock: number;
  warranty: string;
  image: string;
  shortDescription: string;
  featured: boolean;
  releasedOrder: number;
  variants: ProductVariant[];
  specs: ProductSpec[];
}

export const CATEGORIES: {
  name: ProductCategory;
  description: string;
  slug: string;
}[] = [
  {
    name: "Laptop",
    description: "Ultrabook, workstation, dan laptop performa tinggi",
    slug: "Laptop",
  },
  {
    name: "Smartphone",
    description: "Flagship resmi baru dan unit second bergaransi",
    slug: "Smartphone",
  },
  {
    name: "Audio",
    description: "Headphone ANC, TWS, dan speaker desktop presisi",
    slug: "Audio",
  },
  {
    name: "Monitor",
    description: "Panel 4K akurasi warna tinggi untuk kerja dan kreatif",
    slug: "Monitor",
  },
  {
    name: "Aksesoris & Komponen",
    description: "Keyboard mekanikal, mouse ergonomis, dan SSD NVMe",
    slug: "Aksesoris & Komponen",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-mbp-14-m3pro",
    slug: "macbook-pro-14-m3-pro",
    name: "Apple MacBook Pro 14 M3 Pro",
    brand: "Apple",
    category: "Laptop",
    condition: "Baru",
    conditionNote: "Segel Resmi Indonesia (PA/A)",
    price: 28499000,
    stock: 5,
    warranty: "Garansi Resmi iBox / Apple Indonesia 1 Tahun",
    image: "/images/products/macbook-pro-14-m3-pro.jpg",
    shortDescription:
      "Laptop workstation ringkas dengan chip Apple M3 Pro 11-core CPU, layar Liquid Retina XDR 120Hz, dan daya tahan baterai hingga 18 jam untuk komputasi berat dan editing video.",
    featured: true,
    releasedOrder: 14,
    variants: [
      { id: "sb-512", name: "Space Black - 18GB / 512GB" },
      { id: "sv-512", name: "Silver - 18GB / 512GB" },
      { id: "sb-1tb", name: "Space Black - 18GB / 1TB", priceOffset: 3500000 },
    ],
    specs: [
      { label: "Prosesor", value: "Apple M3 Pro (11-Core CPU, 14-Core GPU)" },
      { label: "Memori (RAM)", value: "18GB Unified Memory" },
      { label: "Penyimpanan", value: "512GB / 1TB NVMe SSD" },
      { label: "Layar", value: "14.2 inci Liquid Retina XDR (3024 x 1964) 120Hz" },
      { label: "Port & Konektivitas", value: "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3, Wi-Fi 6E" },
      { label: "Bobot", value: "1.61 kg" },
    ],
  },
  {
    id: "prod-thinkpad-x1c-g11",
    slug: "lenovo-thinkpad-x1-carbon-gen-11",
    name: "Lenovo ThinkPad X1 Carbon Gen 11",
    brand: "Lenovo",
    category: "Laptop",
    condition: "Second",
    conditionNote: "Mulus 98%, Baterai Cycle Count 34, Unit + Charger Original",
    price: 14750000,
    stock: 2,
    warranty: "Garansi Toko Kyy Store 90 Hari (Hardware & SSD)",
    image: "/images/products/thinkpad-x1-carbon-g11.jpg",
    shortDescription:
      "Ultrabook bisnis legendaris berbahan serat karbon dengan bobot hanya 1.12 kg. Unit second hasil QC 24 titik, keyboard taktil presisi, dan performa stabil untuk mobilitas profesional.",
    featured: true,
    releasedOrder: 10,
    variants: [
      { id: "i7-16-512", name: "Core i7-1365U - 16GB / 512GB" },
      { id: "i7-16-1tb", name: "Core i7-1365U - 16GB / 1TB", priceOffset: 950000 },
    ],
    specs: [
      { label: "Prosesor", value: "Intel Core i7-1365U vPro (10-Core, up to 5.2GHz)" },
      { label: "Memori (RAM)", value: "16GB LPDDR5-6400" },
      { label: "Penyimpanan", value: "512GB / 1TB PCIe Gen 4 SSD" },
      { label: "Layar", value: "14 inci WUXGA (1920 x 1200) IPS Anti-Glare 400 nits" },
      { label: "Keamanan", value: "Fingerprint Match-on-Chip, IR Camera Privacy Shutter" },
      { label: "Bobot", value: "1.12 kg" },
    ],
  },
  {
    id: "prod-rog-zephyrus-g14",
    slug: "asus-rog-zephyrus-g14-oled",
    name: "ASUS ROG Zephyrus G14 OLED",
    brand: "ASUS",
    category: "Laptop",
    condition: "Baru",
    conditionNote: "Segel Resmi ASUS Indonesia, Termasuk Sleeve",
    price: 25999000,
    stock: 4,
    warranty: "Garansi Resmi ASUS Indonesia 2 Tahun + Accidental Damage",
    image: "/images/products/asus-rog-zephyrus-g14.jpg",
    shortDescription:
      "Laptop kreator dan gaming tipis dengan bodi CNC aluminum, layar 3K OLED 120Hz terkalibrasi Pantone, dan GPU RTX 4060 yang siap menangani rendering 3D maupun game modern.",
    featured: false,
    releasedOrder: 13,
    variants: [
      { id: "gray-16-1tb", name: "Eclipse Gray - 16GB / 1TB" },
      { id: "white-32-1tb", name: "Platinum White - 32GB / 1TB", priceOffset: 2400000 },
    ],
    specs: [
      { label: "Prosesor", value: "AMD Ryzen 9 8945HS (8-Core / 16-Thread)" },
      { label: "Grafis", value: "NVIDIA GeForce RTX 4060 8GB GDDR6 (90W)" },
      { label: "Memori (RAM)", value: "16GB / 32GB LPDDR5X-6400" },
      { label: "Layar", value: "14 inci ROG Nebula 3K OLED (2880 x 1800) 120Hz" },
      { label: "Penyimpanan", value: "1TB PCIe 4.0 NVMe M.2 SSD" },
      { label: "Bobot", value: "1.50 kg" },
    ],
  },
  {
    id: "prod-iphone-15-pro",
    slug: "iphone-15-pro-256gb-ibox",
    name: "Apple iPhone 15 Pro",
    brand: "Apple",
    category: "Smartphone",
    condition: "Second",
    conditionNote: "Ex Resmi iBox, Mulus 99%, Battery Health 94%, Fullset",
    price: 15850000,
    stock: 3,
    warranty: "Garansi Toko Kyy Store 60 Hari + Garansi IMEI Seumur Hidup",
    image: "/images/products/iphone-15-pro-titanium.jpg",
    shortDescription:
      "Flagship ringkas berbahan titanium grade 5 dengan chip A17 Pro, port USB-C 10Gbps, dan sistem kamera ProRAW 48MP. Seluruh fungsi Face ID, True Tone, dan sensor telah lolos inspeksi ketat.",
    featured: true,
    releasedOrder: 11,
    variants: [
      { id: "nat-256", name: "Natural Titanium - 256GB" },
      { id: "blk-256", name: "Black Titanium - 256GB" },
      { id: "nat-512", name: "Natural Titanium - 512GB", priceOffset: 2200000 },
    ],
    specs: [
      { label: "Chipset", value: "Apple A17 Pro (3nm)" },
      { label: "Layar", value: "6.1 inci Super Retina XDR OLED ProMotion 120Hz" },
      { label: "Kamera Belakang", value: "48MP Utama + 12MP Ultrawide + 12MP 3x Telephoto" },
      { label: "Material", value: "Aerospace-Grade Titanium dengan Ceramic Shield" },
      { label: "Konektor", value: "USB-C (USB 3 hingga 10Gb/s)" },
      { label: "Kesehatan Baterai", value: "94% Original (Belum Pernah Servis)" },
    ],
  },
  {
    id: "prod-galaxy-s24-ultra",
    slug: "samsung-galaxy-s24-ultra",
    name: "Samsung Galaxy S24 Ultra 5G",
    brand: "Samsung",
    category: "Smartphone",
    condition: "Baru",
    conditionNote: "Segel Resmi SEIN Indonesia",
    price: 18999000,
    stock: 7,
    warranty: "Garansi Resmi Samsung Indonesia (SEIN) 1 Tahun",
    image: "/images/products/samsung-galaxy-s24-ultra.jpg",
    shortDescription:
      "Perangkat produktivitas flagship dengan rangka titanium, S Pen terintegrasi, layar datar QHD+ anti-reflektif Gorilla Armor, dan kamera telefoto periskop 50MP 5x optical zoom.",
    featured: true,
    releasedOrder: 12,
    variants: [
      { id: "gray-256", name: "Titanium Gray - 12GB / 256GB" },
      { id: "black-256", name: "Titanium Black - 12GB / 256GB" },
      { id: "gray-512", name: "Titanium Gray - 12GB / 512GB", priceOffset: 2000000 },
    ],
    specs: [
      { label: "Chipset", value: "Qualcomm Snapdragon 8 Gen 3 for Galaxy" },
      { label: "Layar", value: "6.8 inci Dynamic AMOLED 2X QHD+ 120Hz (2600 nits)" },
      { label: "Memori & Storage", value: "12GB RAM / 256GB atau 512GB UFS 4.0" },
      { label: "Kamera", value: "200MP Wide + 50MP 5x Tele + 10MP 3x Tele + 12MP Ultrawide" },
      { label: "Baterai", value: "5000 mAh, Fast Charging 45W" },
      { label: "Ketahanan", value: "IP68 & S Pen Built-in" },
    ],
  },
  {
    id: "prod-xiaomi-14t-pro",
    slug: "xiaomi-14t-pro-5g",
    name: "Xiaomi 14T Pro 5G",
    brand: "Xiaomi",
    category: "Smartphone",
    condition: "Baru",
    conditionNote: "Segel Resmi Xiaomi Indonesia, Bonus Adapter 120W",
    price: 8999000,
    stock: 9,
    warranty: "Garansi Resmi Xiaomi Indonesia 24 Bulan",
    image: "/images/products/xiaomi-14t-pro.jpg",
    shortDescription:
      "Smartphone kelas atas dengan lensa optik Leica Summilux, chipset Dimensity 9300+, layar AMOLED 144Hz, serta pengisian daya HyperCharge 120W yang penuh dalam 19 menit.",
    featured: false,
    releasedOrder: 9,
    variants: [
      { id: "titan-blk-512", name: "Titan Black - 12GB / 512GB" },
      { id: "titan-gry-512", name: "Titan Gray - 12GB / 512GB" },
    ],
    specs: [
      { label: "Chipset", value: "MediaTek Dimensity 9300+ (4nm)" },
      { label: "Layar", value: "6.67 inci CrystalRes AMOLED 144Hz" },
      { label: "Kamera", value: "50MP Leica Summilux + 50MP Tele + 12MP Ultrawide" },
      { label: "Pengisian Daya", value: "120W HyperCharge + 50W Wireless" },
      { label: "Memori", value: "12GB LPDDR5X / 512GB UFS 4.0" },
      { label: "Rating", value: "IP68 Tahan Air & Debu" },
    ],
  },
  {
    id: "prod-sony-wh1000xm5",
    slug: "sony-wh-1000xm5-wireless-anc",
    name: "Sony WH-1000XM5 Wireless ANC",
    brand: "Sony",
    category: "Audio",
    condition: "Baru",
    conditionNote: "Segel Resmi PT Sony Indonesia",
    price: 4699000,
    stock: 11,
    warranty: "Garansi Resmi Sony Indonesia 1 Tahun",
    image: "/images/products/sony-wh-1000xm5.jpg",
    shortDescription:
      "Headphone nirkabel referensi dengan 8 mikrofon peredam bising aktif, dukungan codec LDAC hi-res, multipoint Bluetooth 5.2, dan baterai hingga 30 jam dengan ANC aktif.",
    featured: true,
    releasedOrder: 8,
    variants: [
      { id: "xm5-black", name: "Matte Black" },
      { id: "xm5-silver", name: "Platinum Silver" },
      { id: "xm5-blue", name: "Midnight Blue" },
    ],
    specs: [
      { label: "Driver", value: "30mm Precision-Engineered Carbon Fiber" },
      { label: "Peredam Bising", value: "Auto NC Optimizer + Integrated Processor V1 & QN1" },
      { label: "Konektivitas", value: "Bluetooth 5.2, Multipoint 2 Perangkat, Jack 3.5mm" },
      { label: "Codec Audio", value: "SBC, AAC, LDAC" },
      { label: "Daya Tahan Baterai", value: "Hingga 30 Jam (ANC Aktif)" },
      { label: "Bobot", value: "250 gram" },
    ],
  },
  {
    id: "prod-airpods-pro-2",
    slug: "apple-airpods-pro-2-usbc",
    name: "Apple AirPods Pro 2 (USB-C)",
    brand: "Apple",
    category: "Audio",
    condition: "Second",
    conditionNote: "Ex Resmi iBox, Bersih Steril, Eartips Lengkap XS-L, Box Ada",
    price: 2650000,
    stock: 4,
    warranty: "Garansi Toko Kyy Store 30 Hari",
    image: "/images/products/airpods-pro-2.jpg",
    shortDescription:
      "In-ear monitor harian terbaik untuk ekosistem Apple dengan chip H2, Adaptive Transparency, Conversation Awareness, dan casing MagSafe USB-C bersertifikasi IP54.",
    featured: false,
    releasedOrder: 6,
    variants: [{ id: "usbc-std", name: "White - MagSafe Case USB-C" }],
    specs: [
      { label: "Chip Audio", value: "Apple H2 Headphone Chip + U1 di Casing" },
      { label: "Mode Audio", value: "Active Noise Cancellation & Adaptive Audio" },
      { label: "Ketahanan", value: "IP54 Tahan Debu, Keringat, dan Percikan Air" },
      { label: "Daya Tahan", value: "6 Jam (Buds) / 30 Jam Total dengan Casing" },
      { label: "Port Pengisian", value: "USB-C, MagSafe, Apple Watch Charger" },
    ],
  },
  {
    id: "prod-audioengine-a2",
    slug: "audioengine-a2-plus-wireless",
    name: "Audioengine A2+ Wireless Speaker",
    brand: "Audioengine",
    category: "Audio",
    condition: "Second",
    conditionNote: "Mulus 96%, Kabinet Kayu Tanpa Dent, Kabel Lengkap",
    price: 3150000,
    stock: 2,
    warranty: "Garansi Toko Kyy Store 60 Hari",
    image: "/images/products/audioengine-a2-plus.jpg",
    shortDescription:
      "Sepasang speaker bookshelf desktop bertenaga dengan DAC USB internal 16-bit, aptX Bluetooth, dan karakter suara natural yang lapang untuk setup meja kerja minimalis.",
    featured: false,
    releasedOrder: 4,
    variants: [
      { id: "a2-black", name: "Satin Black" },
      { id: "a2-white", name: "Gloss White" },
    ],
    specs: [
      { label: "Tipe Amplifier", value: "Dual Class AB Monolithic (60W Peak)" },
      { label: "Driver", value: "2.75 inci Aramid Fiber Woofer + 0.75 inci Silk Tweeter" },
      { label: "Input", value: "USB Audio, Bluetooth 5.0 aptX, RCA, 3.5mm Stereo" },
      { label: "Rentang Frekuensi", value: "65Hz - 22kHz (+/- 2.0dB)" },
      { label: "Dimensi per Unit", value: "15.2 x 10.2 x 13.3 cm" },
    ],
  },
  {
    id: "prod-lg-27up850n",
    slug: "lg-ultrafine-27up850n-4k-usbc",
    name: "LG UltraFine 27UP850N-W 27\" 4K IPS",
    brand: "LG",
    category: "Monitor",
    condition: "Baru",
    conditionNote: "Segel Resmi LG Indonesia, Zero Dead Pixel Guarantee",
    price: 5899000,
    stock: 6,
    warranty: "Garansi Resmi LG Indonesia 3 Tahun",
    image: "/images/products/lg-ultrafine-27-4k.jpg",
    shortDescription:
      "Monitor produktivitas 27 inci resolusi 4K UHD dengan cakupan warna DCI-P3 95%, dukungan USB-C Power Delivery hingga 90W dalam satu kabel, dan stand ergonomis penuh.",
    featured: true,
    releasedOrder: 7,
    variants: [{ id: "lg-27-std", name: "27 Inch 4K IPS (USB-C 90W)" }],
    specs: [
      { label: "Ukuran & Panel", value: "27 inci IPS Anti-Glare (3840 x 2160)" },
      { label: "Akurasi Warna", value: "DCI-P3 95% (Typ.), VESA DisplayHDR 400" },
      { label: "Refresh Rate", value: "60Hz, 5ms GtG, AMD FreeSync" },
      { label: "Konektivitas", value: "USB-C (PD 90W + DisplayPort), 2x HDMI, DP 1.4, 2x USB-A" },
      { label: "Ergonomi Stand", value: "Tilt, Height Adjustment, dan Pivot 90 Derajat" },
    ],
  },
  {
    id: "prod-dell-u2723qe",
    slug: "dell-ultrasharp-u2723qe-4k",
    name: "Dell UltraSharp U2723QE 27\" 4K IPS Black",
    brand: "Dell",
    category: "Monitor",
    condition: "Second",
    conditionNote: "Mulus 98%, Panel Bersih Tanpa Backlight Bleed Berlebih, Box Ada",
    price: 6950000,
    stock: 3,
    warranty: "Garansi Resmi Dell ProSupport Sisa 14 Bulan",
    image: "/images/products/dell-ultrasharp-u2723qe.jpg",
    shortDescription:
      "Monitor referensi profesional berteknologi IPS Black dengan rasio kontras 2000:1, hub RJ45 Ethernet terintegrasi, dan fitur KVM untuk mengendalikan dua komputer sekaligus.",
    featured: false,
    releasedOrder: 5,
    variants: [{ id: "dell-u27", name: "27 Inch IPS Black + RJ45 Hub" }],
    specs: [
      { label: "Panel", value: "27 inci 4K UHD IPS Black (Rasio Kontras 2000:1)" },
      { label: "Cakupan Warna", value: "100% sRGB, 100% Rec.709, 98% DCI-P3" },
      { label: "Hub Terintegrasi", value: "USB-C PD 90W, RJ45 Gigabit LAN, 5x USB-A 10Gbps" },
      { label: "Fitur Tambahan", value: "Built-in KVM Switch, Picture-by-Picture" },
      { label: "Bezel", value: "InfinityEdge 4-Sisi Tipis" },
    ],
  },
  {
    id: "prod-keychron-q1-pro",
    slug: "keychron-q1-pro-mechanical-keyboard",
    name: "Keychron Q1 Pro Wireless QMK/VIA",
    brand: "Keychron",
    category: "Aksesoris & Komponen",
    condition: "Baru",
    conditionNote: "Segel Baru, Garansi Distributor Resmi Indonesia",
    price: 2890000,
    stock: 8,
    warranty: "Garansi Resmi Distributor 1 Tahun",
    image: "/images/products/keychron-q1-pro.jpg",
    shortDescription:
      "Keyboard mekanikal kustom 75% berbahan full CNC aluminum dengan struktur double-gasket, keycap PBT, konektivitas Bluetooth 5.1 dan kabel USB-C, serta dukungan remap QMK/VIA.",
    featured: true,
    releasedOrder: 3,
    variants: [
      { id: "blk-red", name: "Carbon Black - K Pro Red (Linear)" },
      { id: "blk-banana", name: "Carbon Black - K Pro Banana (Tactile)" },
      { id: "wht-brown", name: "Shell White - K Pro Brown (Tactile)" },
    ],
    specs: [
      { label: "Layout", value: "75% Compact + Rotary Knob (82 Tombol)" },
      { label: "Material Bodi", value: "Full CNC Machined 6063 Aluminum" },
      { label: "Mounting", value: "Double-Gasket Mount + Polycarbonate Plate" },
      { label: "Fitur PCB", value: "Hot-Swappable 5-Pin, South-Facing, QMK/VIA" },
      { label: "Koneksi", value: "Bluetooth 5.1 (3 Device) & USB-C Wired (4000mAh)" },
    ],
  },
  {
    id: "prod-mx-master-3s",
    slug: "logitech-mx-master-3s-wireless",
    name: "Logitech MX Master 3S Wireless Mouse",
    brand: "Logitech",
    category: "Aksesoris & Komponen",
    condition: "Baru",
    conditionNote: "Segel Resmi Logitech Indonesia + Logi Bolt Receiver",
    price: 1549000,
    stock: 14,
    warranty: "Garansi Resmi Logitech Indonesia 1 Tahun",
    image: "/images/products/logitech-mx-master-3s.svg",
    shortDescription:
      "Mouse produktivitas ergonomis dengan klik hening (Quiet Clicks), sensor Darkfield 8000 DPI yang bekerja di atas permukaan kaca, dan roda gulir elektromagnetik MagSpeed.",
    featured: false,
    releasedOrder: 2,
    variants: [
      { id: "mx-graphite", name: "Graphite" },
      { id: "mx-pale-gray", name: "Pale Gray" },
    ],
    specs: [
      { label: "Sensor", value: "Darkfield High Precision 200 - 8000 DPI" },
      { label: "Scroll Wheel", value: "MagSpeed Electromagnetic + Horizontal Thumb Wheel" },
      { label: "Konektivitas", value: "Bluetooth Low Energy + Logi Bolt USB Receiver" },
      { label: "Multi-Device", value: "Easy-Switch hingga 3 Perangkat (Logi Flow)" },
      { label: "Baterai", value: "Li-Po 500mAh (Hingga 70 Hari via USB-C)" },
    ],
  },
  {
    id: "prod-samsung-990-pro",
    slug: "samsung-990-pro-nvme-ssd",
    name: "Samsung 990 PRO PCIe 4.0 NVMe SSD",
    brand: "Samsung",
    category: "Aksesoris & Komponen",
    condition: "Baru",
    conditionNote: "Segel Resmi Distributor Samsung Indonesia",
    price: 2950000,
    stock: 10,
    warranty: "Garansi Resmi Samsung 5 Tahun / 1200 TBW",
    image: "/images/products/samsung-990-pro-2tb.svg",
    shortDescription:
      "SSD NVMe M.2 terkencang di kelas PCIe 4.0 dengan kecepatan baca sekuensial hingga 7.450 MB/s. Ideal untuk upgrade laptop workstation, PC editing, maupun konsol PS5.",
    featured: false,
    releasedOrder: 1,
    variants: [
      { id: "ssd-1tb", name: "1TB Standard", priceOffset: -1150000 },
      { id: "ssd-2tb", name: "2TB Standard" },
      { id: "ssd-2tb-hs", name: "2TB with Heatsink", priceOffset: 250000 },
    ],
    specs: [
      { label: "Antarmuka", value: "PCIe Gen 4.0 x4, NVMe 2.0" },
      { label: "Form Factor", value: "M.2 (2280)" },
      { label: "Kecepatan Baca", value: "Hingga 7.450 MB/s" },
      { label: "Kecepatan Tulis", value: "Hingga 6.900 MB/s" },
      { label: "Kontrol Termal", value: "Controller Berlapis Nikel + Label Penyebar Panas" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getEffectivePrice(
  product: Product,
  variantId?: string
): number {
  if (!variantId) return product.price;
  const variant = product.variants.find((v) => v.id === variantId);
  return product.price + (variant?.priceOffset ?? 0);
}
