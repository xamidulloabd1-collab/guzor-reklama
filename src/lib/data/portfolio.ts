export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  materials: string[];
  completedAt: string;
  client: string;
  location: string;
  image: string;
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: "kitoblar-prezident",
    title: "O'zbekiston Prezidenti Kitoblari",
    category: "Alucobond + Yoritish",
    description: "Prezident asarlari devori — yoritilgan stend.",
    fullDescription:
      "O'zbekiston Respublikasi Prezidenti asarlari uchun maxsus devor loyihasi. Yoritilgan ramkali stendlarda kitoblar, qonun hujjatlari va tarixiy materiallar joylashtirilgan.",
    materials: ["Alucobond", "LED", "Metall ramka", "Shisha"],
    completedAt: "2024-11-15",
    client: "Ta'lim muassasasi",
    location: "O'zbekiston",
    image: "/images/projects/kitoblar-prezident.svg",
    featured: true,
  },
  {
    slug: "parda-bobo",
    title: "Parda Bobo Restorani",
    category: "3D Harflar",
    description: "Kechki yoritilgan hajmli harflar.",
    fullDescription:
      "PARDA BOBO restorani uchun kechki ko'rinishda yorqin yoritilgan 3D hajmli harflar. Har bir harf alohida LED bilan yoritilgan.",
    materials: ["Akril", "LED", "Metall"],
    completedAt: "2024-10-20",
    client: "Parda Bobo Restorani",
    location: "O'zbekiston",
    image: "/images/projects/parda-bobo.svg",
    featured: true,
  },
  {
    slug: "lego-metal",
    title: "LEGO METAL Qurilish Materiallari",
    category: "Yoritilgan Lavha",
    description: "Qora fonda oltin yoritilgan logotip va matn.",
    fullDescription:
      "LEGO METAL qurilish materiallari do'koni uchun maxsus yoritilgan lavha. Qora akril fonda oltin LED yoritilgan harflar.",
    materials: ["Akril", "LED", "Metall"],
    completedAt: "2024-09-15",
    client: "LEGO METAL",
    location: "O'zbekiston",
    image: "/images/projects/lego-metal.svg",
    featured: true,
  },
  {
    slug: "juma-bobo",
    title: "JUMA BOBO Savdo Majmuasi",
    category: "LED + Fasad",
    description: "Uch qavatli bino fasadi — yoritilgan logotiplar.",
    fullDescription:
      "JUMA BOBO savdo majmuasi uchun to'liq fasad loyihasi: yuqori qavatda yoritilgan savdo majmuasi yozuvi, birinchi qavatda FERUZ MARKET vitrinalari.",
    materials: ["LED", "Alyuminiy", "Bosma", "Akrilar"],
    completedAt: "2024-08-30",
    client: "Juma Bobo Savdo Majmuasi",
    location: "O'zbekiston",
    image: "/images/projects/juma-bobo.svg",
    featured: true,
  },
  {
    slug: "sabrina",
    title: "SABRINA Do'koni",
    category: "Hajmli Harflar",
    description: "Oltin hajmli harflar — zamonaviy do'kon.",
    fullDescription:
      "SABRINA do'koni uchun oltin rangli hajmli harflar. Bino old qismida individual dizaynga ega logotip bilan birga.",
    materials: ["Metall", "Akril", "Oltin qoplama"],
    completedAt: "2024-07-20",
    client: "Sabrina",
    location: "O'zbekiston",
    image: "/images/projects/sabrina.svg",
  },
  {
    slug: "mubina-shoes",
    title: "MUBINA SHOES",
    category: "LED Yoritish",
    description: "Qizil yoritilgan poyabzal do'koni lavhasi.",
    fullDescription:
      "MUBINA SHOES poyabzal do'koni uchun yorqin qizil LED yoritilgan lavha. Kechki ko'rinishda alohida e'tibor tortadi.",
    materials: ["LED", "Akril", "Metall"],
    completedAt: "2024-06-10",
    client: "Mubina Shoes",
    location: "O'zbekiston",
    image: "/images/projects/mubina-shoes.svg",
  },
  {
    slug: "feruz-market",
    title: "FERUZ MARKET",
    category: "Vitrina + Yoritish",
    description: "24/7 savdo do'koni uchun to'liq vitrina loyihasi.",
    fullDescription:
      "FERUZ MARKET 24/7 savdo do'koni uchun to'liq vitrina loyihasi. Yoritilgan vitrinalar, LED logotiplar.",
    materials: ["Bosma", "LED", "Akril", "Alyuminiy"],
    completedAt: "2024-05-25",
    client: "Feruz Market",
    location: "O'zbekiston",
    image: "/images/projects/feruz-market.svg",
  },
  {
    slug: "sas-telefon",
    title: "SAS TELEFON USTAXONA",
    category: "Akril Yoritilgan Lavha",
    description: "Telefon ta'mirlash ustaxonasi uchun ko'k lavha.",
    fullDescription:
      "SAS TELEFON USTAXONA uchun yorqin ko'k LED yoritilgan lavha. Akril asosda, turli telefon brendlari logotiplari bilan.",
    materials: ["Akril", "LED", "Bosma"],
    completedAt: "2024-04-15",
    client: "SAS Telefon Ustaxonasi",
    location: "O'zbekiston",
    image: "/images/projects/sas-telefon.svg",
  },
  {
    slug: "mira-gold",
    title: "Mira Gold",
    category: "LED Yoritilgan Lavha",
    description: "Oltin do'koni uchun toj logotipi bilan lavha.",
    fullDescription:
      "Mira Gold zargarlik do'koni uchun maxsus yoritilgan lavha. Toj logotipi va oltin rangli yozuv.",
    materials: ["LED", "Akril", "Metall"],
    completedAt: "2024-03-20",
    client: "Mira Gold",
    location: "O'zbekiston",
    image: "/images/projects/mira-gold.svg",
  },
  {
    slug: "pearson-btec",
    title: "Pearson BTEC 3D Harflar",
    category: "Hajmli Harflar",
    description: "Ta'lim markazi uchun 3D hajmli harflar.",
    fullDescription:
      "Pearson BTEC ta'lim markazi uchun 3D hajmli harflar. Oq devorda qora va apelsin rangli harflar.",
    materials: ["Akril", "Metall", "Bosma"],
    completedAt: "2024-02-10",
    client: "Pearson BTEC",
    location: "O'zbekiston",
    image: "/images/projects/pearson-btec.svg",
  },
  {
    slug: "tarjimai-hol",
    title: "Muqaddas Qadriyatlar Devori",
    category: "Alucobond + LED",
    description: "Davlat ramzlari va qadriyatlar devori.",
    fullDescription:
      "O'zbekiston Respublikasi davlat bayrog'i, gerbi, madhiyasi va Prezident asarlari aks ettirilgan maxsus devor.",
    materials: ["Alucobond", "LED", "Shisha"],
    completedAt: "2024-01-15",
    client: "Ta'lim muassasasi",
    location: "O'zbekiston",
    image: "/images/projects/tarjimai-hol.svg",
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return PROJECTS.filter((p) => p.featured);
}
