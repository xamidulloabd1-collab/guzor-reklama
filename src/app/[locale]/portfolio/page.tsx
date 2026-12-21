import Link from "next/link";
import Image from "next/image";
import { PROJECTS } from "@/lib/data/portfolio";

export default function PortfolioPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return (
    <main className="container-x py-24">
      <div className="mb-16">
        <p className="text-accent-orange font-mono text-xs tracking-widest mb-2">
          PORTFOLIO
        </p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tightest">
          Ishlarimiz
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {PROJECTS.map((p, i) => (
          <Link
            key={p.slug}
            href={`/${locale}/portfolio/${p.slug}`}
            className="group relative aspect-[4/3] bg-ink-2 border border-white/5 rounded-2xl overflow-hidden hover:border-accent-orange transition"
          >
            <Image
              src={p.image}
              alt={p.title}
              fill
              className="object-cover group-hover:scale-105 transition duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
            <div className="absolute top-6 right-6 text-6xl font-bold text-white/[0.15]">
              0{i + 1}
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xs text-accent-orange font-mono mb-2">
                {p.category.toUpperCase()}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold group-hover:text-accent-orange transition">
                {p.title}
              </h3>
              <p className="text-sm text-text-secondary mt-2">{p.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
