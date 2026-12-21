"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { saveDesign } from "@/lib/auth/localAuth";

const Scene = dynamic(
  () =>
    import("@/components/configurator/ChannelLetterScene").then(
      (m) => m.ChannelLetterScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="aspect-video bg-ink-2 rounded-xl flex items-center justify-center text-text-secondary">
        3D yuklanmoqda...
      </div>
    ),
  }
);

export default function ConfiguratorPage() {
  const [config, setConfig] = useState({
    text: "GUZOR",
    color: "#FF6B24",
    thickness: 0.2,
    illuminated: true,
    size: 1,
  });
  const [saved, setSaved] = useState(false);

  function handleSave() {
    saveDesign({
      name: config.text,
      productType: "channel_letter",
      config,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <main className="container-x py-12">
      <div className="mb-8">
        <p className="text-accent-orange font-mono text-xs tracking-widest mb-2">
          3D KONSTRUKTOR
        </p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tightest">
          Haqiqiy vaqtda dizayn
        </h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 bg-ink-2">
          <Scene config={config} />
        </div>

        <aside className="bg-ink-2 rounded-2xl p-6 space-y-5 border border-white/5 h-fit">
          <div>
            <label className="text-sm text-text-secondary">Matn (max 12 belgi)</label>
            <input
              value={config.text}
              maxLength={12}
              onChange={(e) => setConfig({ ...config, text: e.target.value })}
              className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-accent-orange"
            />
          </div>

          <div>
            <label className="text-sm text-text-secondary">Rang</label>
            <div className="flex gap-2 mt-2">
              <input
                type="color"
                value={config.color}
                onChange={(e) => setConfig({ ...config, color: e.target.value })}
                className="w-full h-10 rounded-lg cursor-pointer bg-ink-3 border border-white/10"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-text-secondary">
              Qalinlik: {config.thickness.toFixed(2)}
            </label>
            <input
              type="range"
              min="0.05"
              max="0.5"
              step="0.05"
              value={config.thickness}
              onChange={(e) =>
                setConfig({ ...config, thickness: +e.target.value })
              }
              className="w-full mt-2 accent-accent-orange"
            />
          </div>

          <div>
            <label className="text-sm text-text-secondary">
              Harf balandligi: {config.size.toFixed(1)}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={config.size}
              onChange={(e) => setConfig({ ...config, size: +e.target.value })}
              className="w-full mt-2 accent-accent-orange"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={config.illuminated}
              onChange={(e) =>
                setConfig({ ...config, illuminated: e.target.checked })
              }
              className="w-4 h-4 accent-accent-orange"
            />
            <span className="text-sm">LED yoritish</span>
          </label>

          <button
            onClick={handleSave}
            className="w-full bg-accent-orange text-ink font-bold py-3 rounded-lg hover:bg-accent-amber transition"
          >
            {saved ? "✅ Saqlandi!" : "Dizaynni saqlash"}
          </button>

          <p className="text-xs text-text-secondary text-center">
            Kamerani aylantirish: sichqoncha bilan sudrab
          </p>
        </aside>
      </div>
    </main>
  );
}
