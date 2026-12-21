"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ShowroomScene = dynamic(
  () => import("./ShowroomScene").then((m) => m.ShowroomScene),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center bg-ink">
        <div className="text-accent-orange font-mono text-xs tracking-widest animate-pulse">
          3D YUKLANMOQDA...
        </div>
      </div>
    ),
  }
);

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { num: "01", title: "BRAND REVEAL", headline: "REKLAMA — BU SHUNCHAKI YOZUV EMAS.", sub: "BU SIZNING BRANDINGIZNING YUZIDIR." },
  { num: "02", title: "OUTDOOR ADVERTISING", headline: "Tashqi reklama —", sub: "brendingizning ko'chadagi ovozi." },
  { num: "03", title: "3D CHANNEL LETTERS", headline: "Hajmli harflar,", sub: "yorug'lik va shakl uyg'unligi." },
  { num: "04", title: "MATERIALS & TECHNOLOGY", headline: "Material tanlash —", sub: "sifat va uzoq umr kaliti." },
  { num: "05", title: "LED & ILLUMINATION", headline: "LED yoritish —", sub: "kechayu kunduz ko'rinadigan brend." },
  { num: "06", title: "CUSTOM CONFIGURATION", headline: "Individual dizayn —", sub: "har bir loyiha noyob." },
  { num: "07", title: "OUR PROJECTS", headline: "Ishlarimiz —", sub: "real natijalar, real mijozlar." },
  { num: "08", title: "START YOUR PROJECT", headline: "Loyihani boshlashga tayyormisiz?", sub: "Biz bilan bog'laning." },
];

export function CinematicHero({ locale }: { locale: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [chapter, setChapter] = useState(0);
  const [vh, setVh] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => setVh(window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!containerRef.current || !vh) return;
    if (typeof window === "undefined") return;

    const totalScroll = vh * CHAPTERS.length;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: `+=${totalScroll}`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          setChapter(Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length)));
        },
      });
    });

    return () => ctx.revert();
  }, [vh]);

  const currentChapter = CHAPTERS[chapter];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-ink overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <ShowroomScene progress={progress} />
      </div>

      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-24 left-5 md:left-10">
          <p className="text-accent-orange font-mono text-xs tracking-widest">
            GUZOR TASHQI REKLAMA
          </p>
        </div>

        <div className="absolute top-1/2 right-5 md:right-10 -translate-y-1/2 text-right">
          <p className="text-6xl md:text-8xl lg:text-9xl font-bold text-white/[0.06] leading-none">
            {currentChapter.num}
          </p>
        </div>

        <div className="absolute bottom-32 left-5 md:left-10 right-5 md:right-10 max-w-4xl pointer-events-auto">
          <p className="text-accent-orange font-mono text-xs tracking-widest mb-4">{currentChapter.title}</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tightest leading-[0.95]">{currentChapter.headline}</h1>
          <p className="mt-4 text-lg md:text-xl text-text-secondary max-w-xl">{currentChapter.sub}</p>

          {chapter === 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`/${locale}/contact`} className="bg-accent-orange text-ink font-bold px-8 py-4 rounded-lg hover:bg-accent-amber transition">
                LOYIHANI BOSHLASH
              </Link>
              <Link href={`/${locale}/portfolio`} className="border border-white/20 px-8 py-4 rounded-lg hover:border-accent-orange transition">
                ISHLARIMIZNI KO'RISH
              </Link>
            </div>
          )}

          {chapter === CHAPTERS.length - 1 && (
            <div className="mt-8">
              <Link href={`/${locale}/contact`} className="inline-block bg-accent-orange text-ink font-bold px-8 py-4 rounded-lg hover:bg-accent-amber transition">
                BOG'LANISH
              </Link>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
          <div className="h-full bg-accent-orange transition-all duration-150" style={{ width: `${progress * 100}%` }} />
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {CHAPTERS.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === chapter ? "bg-accent-orange w-6" : "bg-white/20"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
