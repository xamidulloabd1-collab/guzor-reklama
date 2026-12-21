export interface ServiceDetail {
  slug: string;
  name: string;
  shortDesc: string;
  description: string;
  features: string[];
  materials: string[];
  category: string;
  measurement: "area" | "piece" | "linear";
  basePrice: number;
  unitPrice: number;
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: "banner",
    name: "Banner bosma",
    shortDesc: "Katta formatli bosma bannerlar.",
    description:
      "Katta formatli bosma bannerlar — tashqi va ichki foydalanish uchun. Yuqori sifatli bosma, UV himoya, uzoq umr.",
    features: [
      "Katta format (50 m² gacha)",
      "UV himoya qatlami",
      "Tez ishlab chiqarish",
      "O'rnatish xizmati mavjud",
    ],
    materials: ["Vinil", "Mesh", "Backlit", "Frontlit"],
    category: "Bosma",
    measurement: "area",
    basePrice: 55000,
    unitPrice: 100000,
  },
  {
    slug: "alucobond",
    name: "Alucobond reklama",
    shortDesc: "Premium kompozit panel reklamalar.",
    description:
      "Alucobond — yuqori sifatli kompozit panel reklamalar. Zamonaviy dizayn, uzoq umr, ob-havoga chidamli.",
    features: [
      "Premium sifat",
      "Ob-havoga chidamli",
      "Zamonaviy dizayn",
      "O'rnatish bilan",
    ],
    materials: ["Alucobond 3mm", "Alucobond 4mm", "Raqobatbardosh"],
    category: "Panel",
    measurement: "area",
    basePrice: 320000,
    unitPrice: 300000,
  },
  {
    slug: "oracal",
    name: "Oracal va vinil",
    shortDesc: "Oracal plyonka va vinil qoplamalar.",
    description:
      "Oracal plyonka va vinil qoplamalar — vitrinalar, oynalar, avtomobillar va boshqa yuzalar uchun.",
    features: [
      "Oracal 641, 641G",
      "Vinil qoplamalar",
      "Olib tashlanadigan",
      "Turli ranglar",
    ],
    materials: ["Oracal 641", "Oracal 641G", "Vinil"],
    category: "Qoplama",
    measurement: "area",
    basePrice: 120000,
    unitPrice: 50000,
  },
  {
    slug: "channel",
    name: "3D hajmli harflar",
    shortDesc: "LED yoritishli hajmli harflar.",
    description:
      "3D hajmli harflar — LED yoritish bilan. Brendingizning eng yorqin yuzi. Har bir harf individual tayyorlanadi.",
    features: [
      "LED yoritish",
      "Individual dizayn",
      "Turli materiallar",
      "Yorqin va uzoq umr",
    ],
    materials: ["Akril", "Kompozit", "Metall", "LED"],
    category: "Hajmli",
    measurement: "piece",
    basePrice: 850000,
    unitPrice: 500000,
  },
  {
    slug: "lightbox",
    name: "Laytboks",
    shortDesc: "Yoritilgan reklama panellari.",
    description:
      "Laytboks — yoritilgan reklama panellari. Kechayu kunduz ko'rinadigan brendingiz uchun ideal yechim.",
    features: [
      "LED yoritish",
      "Yupqa dizayn",
      "Oson o'rnatish",
      "Turli o'lchamlar",
    ],
    materials: ["Akril", "LED", "Metall ramka"],
    category: "Panel",
    measurement: "area",
    basePrice: 450000,
    unitPrice: 200000,
  },
  {
    slug: "led",
    name: "LED reklama",
    shortDesc: "Zamonaviy LED ekranlar va panellar.",
    description:
      "LED reklama — zamonaviy LED ekranlar va panellar. Yuqori yorqinlik, dinamik kontent, uzoq umr.",
    features: [
      "Yuqori yorqinlik",
      "Dinamik kontent",
      "Masofadan boshqarish",
      "Uzoq umr",
    ],
    materials: ["LED modul", "P3", "P4", "P5"],
    category: "LED",
    measurement: "area",
    basePrice: 1200000,
    unitPrice: 500000,
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
