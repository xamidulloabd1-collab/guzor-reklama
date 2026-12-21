import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { PROJECTS, getProjectBySlug } from "@/lib/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default function PortfolioDetailPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const others = PROJECTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <main className="bg-ink">
      {/* Hero */}
      <section className="relative pt-32 pb-16 container-x">
        <div className="max-w-4xl">
          <p className="text-accent-orange font-mono text-xs tracking-widest mb-4">
            {project.category.toUpperCase()}
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tightest leading-[0.95] mb-6">
            {project.title}
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl">
            {project.description}
          </p>
        </div>
      </section>

      {/* Rasm */}
      <section className="container-x pb-16">
        <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
      </section>

      {/* Info */}
      <section className="container-x pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-ink-2 border border-white/5 rounded-2xl p-8">
            <p className="text-xs text-text-secondary font-mono mb-2">MIJOZ</p>
            <p className="font-bold">{project.client}</p>
          </div>
          <div className="bg-ink-2 border border-white/5 rounded-2xl p-8">
            <p className="text-xs text-text-secondary font-mono mb-2">
              JOYLASHUV
            </p>
            <p className="font-bold">{project.location}</p>
          </div>
          <div className="bg-ink-2 border border-white/5 rounded-2xl p-8">
            <p className="text-xs text-text-secondary font-mono mb-2">
              TUGALLANGAN
            </p>
            <p className="font-bold">{project.completedAt}</p>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="container-x pb-16">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold mb-6">Loyiha haqida</h2>
          <p className="text-lg text-text-secondary leading-relaxed mb-8">
            {project.fullDescription}
          </p>

          <h3 className="text-xl font-bold mb-4">Ishlatilgan materiallar</h3>
          <div className="flex flex-wrap gap-2">
            {project.materials.map((m, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-ink-2 border border-white/10 rounded-lg text-sm"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="container-x pb-24">
        <h2 className="text-3xl font-bold mb-8">Boshqa loyihalar</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {others.map((p) => (
            <Link
              key={p.slug}
              href={`/${locale}/portfolio/${p.slug}`}
              className="group bg-ink-2 border border-white/5 rounded-2xl overflow-hidden hover:border-accent-orange transition"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-accent-orange font-mono mb-2">
                  {p.category.toUpperCase()}
                </p>
                <h3 className="text-xl font-bold mb-2 group-hover:text-accent-orange transition">
                  {p.title}
                </h3>
                <p className="text-sm text-text-secondary">{p.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
