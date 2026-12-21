import { notFound } from "next/navigation";
import Link from "next/link";
import { SERVICES, getServiceBySlug } from "@/lib/data/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default function ServiceDetailPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <main className="bg-ink">
      {/* Hero */}
      <section className="relative pt-32 pb-20 container-x">
        <div className="max-w-4xl">
          <p className="text-accent-orange font-mono text-xs tracking-widest mb-4">
            {service.category.toUpperCase()}
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tightest leading-[0.95] mb-6">
            {service.name}
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mb-10">
            {service.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href={`/${locale}/calculator`}
              className="bg-accent-orange text-ink font-bold px-8 py-4 rounded-lg hover:bg-accent-amber transition"
            >
              Narxni hisoblash
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="border border-white/20 px-8 py-4 rounded-lg hover:border-accent-orange transition"
            >
              Buyurtma berish
            </Link>
          </div>
        </div>
      </section>

      {/* Features + Materials */}
      <section className="container-x pb-20">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-ink-2 border border-white/5 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">Xususiyatlar</h2>
            <ul className="space-y-3">
              {service.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-accent-orange mt-1">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-ink-2 border border-white/5 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">Materiallar</h2>
            <div className="flex flex-wrap gap-2">
              {service.materials.map((m, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-ink-3 border border-white/10 rounded-lg text-sm"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing info */}
      <section className="container-x pb-20">
        <div className="bg-gradient-to-br from-ink-2 to-ink-3 border border-accent-orange/30 rounded-2xl p-10 md:p-16">
          <p className="text-accent-orange font-mono text-xs tracking-widest mb-4">
            NARX
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tightest mb-6">
            {service.basePrice.toLocaleString()} so'mdan
          </h2>
          <p className="text-text-secondary mb-8 max-w-2xl">
            Yakuniy narx o'lcham, material va qo'shimcha xizmatlarga qarab
            o'zgaradi. Aniq hisob-kitob uchun kalkulyatordan foydalaning.
          </p>
          <Link
            href={`/${locale}/calculator`}
            className="inline-block bg-accent-orange text-ink font-bold px-8 py-4 rounded-lg hover:bg-accent-amber transition"
          >
            Kalkulyatorga o'tish
          </Link>
        </div>
      </section>

      {/* Boshqa xizmatlar */}
      <section className="container-x pb-24">
        <h2 className="text-3xl font-bold mb-8">Boshqa xizmatlar</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.filter((s) => s.slug !== slug)
            .slice(0, 6)
            .map((s) => (
              <Link
                key={s.slug}
                href={`/${locale}/services/${s.slug}`}
                className="bg-ink-2 border border-white/5 rounded-xl p-6 hover:border-accent-orange transition"
              >
                <h3 className="font-bold mb-2">{s.name}</h3>
                <p className="text-sm text-text-secondary">{s.shortDesc}</p>
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}
