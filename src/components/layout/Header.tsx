import Link from "next/link";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export function Header({ locale }: { locale: string }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ink/80 backdrop-blur-md border-b border-white/5">
      <div className="container-x h-20 flex items-center justify-between">
        <Link href={`/${locale}`} className="font-bold tracking-tightest text-lg">
          GUZOR
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href={`/${locale}/services`} className="hover:text-accent-orange transition">Xizmatlar</Link>
          <Link href={`/${locale}/portfolio`} className="hover:text-accent-orange transition">Ishlarimiz</Link>
          <Link href={`/${locale}/calculator`} className="hover:text-accent-orange transition">Kalkulyator</Link>
          <Link href={`/${locale}/configurator`} className="hover:text-accent-orange transition">3D</Link>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href={`/${locale}/login`} className="text-sm hover:text-accent-orange transition hidden sm:block">
            Kirish
          </Link>
          <Link
            href={`/${locale}/register`}
            className="text-sm px-5 py-2.5 rounded-lg bg-accent-orange text-ink font-bold hover:bg-accent-amber transition"
          >
            Boshlash
          </Link>
        </div>
      </div>
    </header>
  );
}
