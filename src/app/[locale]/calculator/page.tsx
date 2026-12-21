"use client";

import { useState } from "react";
import { calculatePrice, type CalcInput } from "@/lib/pricing/engine";
import { saveOrder } from "@/lib/auth/localAuth";

const SERVICES = [
  { slug: "banner", name: "Banner bosma", rule: { basePrice: 0, perM2: 55000, perUnit: 0, setupFee: 100000, installationPerM2: 15000, designFee: 250000 } },
  { slug: "alucobond", name: "Alucobond reklama", rule: { basePrice: 0, perM2: 320000, perUnit: 0, setupFee: 300000, installationPerM2: 80000, designFee: 500000 } },
  { slug: "oracal", name: "Oracal va vinil", rule: { basePrice: 0, perM2: 120000, perUnit: 0, setupFee: 50000, installationPerM2: 30000, designFee: 200000 } },
  { slug: "channel", name: "3D hajmli harflar", rule: { basePrice: 0, perM2: 850000, perUnit: 0, setupFee: 500000, installationPerM2: 150000, designFee: 800000, lightingPerM2: 120000 } },
  { slug: "lightbox", name: "Laytboks", rule: { basePrice: 0, perM2: 450000, perUnit: 0, setupFee: 200000, installationPerM2: 100000, designFee: 300000, lightingPerM2: 80000 } },
];

export default function CalculatorPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const [serviceSlug, setServiceSlug] = useState("banner");
  const [width, setWidth] = useState(3000);
  const [height, setHeight] = useState(2000);
  const [unit, setUnit] = useState<"mm" | "cm" | "m">("mm");
  const [quantity, setQuantity] = useState(1);
  const [installation, setInstallation] = useState(false);
  const [design, setDesign] = useState(false);
  const [lighting, setLighting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [ordered, setOrdered] = useState(false);

  const service = SERVICES.find((s) => s.slug === serviceSlug)!;

  function handleCalculate() {
    const input: CalcInput = {
      serviceSlug,
      materialSlug: "default",
      width,
      height,
      unit,
      quantity,
      installation,
      design,
      lighting,
    };
    setResult(calculatePrice(input, service.rule));
    setOrdered(false);
  }

  function handleOrder() {
    if (!result) return;
    saveOrder({
      service: service.name,
      config: { width, height, unit, quantity, installation, design, lighting },
      total: result.total,
      status: "NEW",
    });
    setOrdered(true);
  }

  return (
    <main className="container-x py-12">
      <div className="mb-8">
        <p className="text-accent-orange font-mono text-xs tracking-widest mb-2">
          KALKULYATOR
        </p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tightest">
          Narxni hisoblang
        </h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-ink-2 border border-white/5 rounded-2xl p-8 space-y-5">
          <div>
            <label className="text-sm text-text-secondary">Xizmat turi</label>
            <select
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
              className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange"
            >
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.slug}>{s.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-text-secondary">Kenglik</label>
              <input type="number" value={width} min={1} max={50000}
                onChange={(e) => setWidth(+e.target.value)}
                className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange" />
            </div>
            <div>
              <label className="text-sm text-text-secondary">Balandlik</label>
              <input type="number" value={height} min={1} max={50000}
                onChange={(e) => setHeight(+e.target.value)}
                className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-text-secondary">Birlik</label>
              <select value={unit} onChange={(e) => setUnit(e.target.value as any)}
                className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange">
                <option value="mm">mm</option>
                <option value="cm">cm</option>
                <option value="m">m</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-text-secondary">Miqdor</label>
              <input type="number" value={quantity} min={1} max={10000}
                onChange={(e) => setQuantity(+e.target.value)}
                className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={installation} onChange={(e) => setInstallation(e.target.checked)} className="w-4 h-4 accent-accent-orange" />
              <span className="text-sm">O'rnatish xizmati</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={design} onChange={(e) => setDesign(e.target.checked)} className="w-4 h-4 accent-accent-orange" />
              <span className="text-sm">Dizayn xizmati</span>
            </label>
            {serviceSlug === "channel" || serviceSlug === "lightbox" ? (
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={lighting} onChange={(e) => setLighting(e.target.checked)} className="w-4 h-4 accent-accent-orange" />
                <span className="text-sm">LED yoritish</span>
              </label>
            ) : null}
          </div>

          <button onClick={handleCalculate}
            className="w-full bg-accent-orange text-ink font-bold py-3 rounded-lg hover:bg-accent-amber transition">
            Hisoblash
          </button>
        </div>

        <div className="bg-ink-2 border border-accent-orange/30 rounded-2xl p-8 h-fit">
          <h2 className="text-2xl font-bold mb-6">Taxminiy narx</h2>
          {result ? (
            <>
              <div className="space-y-3 mb-6">
                {result.breakdown.map((b: any) => (
                  <div key={b.label} className="flex justify-between text-sm">
                    <span className="text-text-secondary">{b.label}</span>
                    <span>{b.amount.toLocaleString()} so'm</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between text-xl font-bold mb-6">
                <span>Jami</span>
                <span className="text-accent-orange">{result.total.toLocaleString()} so'm</span>
              </div>
              <p className="text-xs text-text-secondary mb-6">
                Bu hisob-kitob taxminiy. Yakuniy narx buyurtma tasdiqlangandan keyin belgilanadi.
              </p>
              <button onClick={handleOrder}
                className="w-full bg-accent-orange text-ink font-bold py-3 rounded-lg hover:bg-accent-amber transition">
                {ordered ? "✅ Buyurtma yuborildi!" : "Buyurtma berish"}
              </button>
            </>
          ) : (
            <p className="text-text-secondary">Parametrlarni kiriting va "Hisoblash" tugmasini bosing.</p>
          )}
        </div>
      </div>
    </main>
  );
}
