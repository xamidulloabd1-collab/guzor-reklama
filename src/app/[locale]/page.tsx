import { CinematicHero } from "@/components/cinematic/CinematicHero";

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return (
    <main className="bg-ink">
      <CinematicHero locale={locale} />
    </main>
  );
}
