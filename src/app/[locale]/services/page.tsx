import Link from "next/link";

const SERVICES = [
  { slug: "banner", name: "Banner bosma", desc: "Katta formatli bosma bannerlar, tashqi va ichki foydalanish uchun." },
  { slug: "alucobond", name: "Alucobond reklama", desc: "Premium sifatli kompozit panel reklamalar." },
  { slug: "oracal", name: "Oracal va vinil", desc: "Oracal plyonka va vinil qoplamalar." },
  { slug: "channel", name: "3D hajmli harflar", desc: "LED yoritishli hajmli harflar." },
  { slug: "lightbox", name: "Laytboks", desc: "Yoritilgan reklama panellari." },
  { slug: "led", name: "LED reklama", desc: "Zamonaviy LED ekranlar va panellar." },
];

export default function ServicesPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return (
    <main className="container-x py-16">
      <div className="mb-12">
        <p className="text-accent-orange font-mono text-xs tracking-widest mb-2">XIZMATLAR</p>
        <h1 className="text-5xl font-bold tracking-tightest">Nimalar qilamiz</h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <Link
            key={s.slug}
            href={`/${locale}/services/${s.slug}`}
            className="bg-ink-2 border border-white/5 rounded-2xl p-8 hover:border-accent-orange transition group"
          >
            <h3 className="text-xl font-bold mb-3 group-hover:text-accent-orange transition">
              {s.name}
            </h3>
            <p className="text-text-secondary text-sm">{s.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
