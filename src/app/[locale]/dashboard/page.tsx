"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getCurrentUser, logoutLocal, getOrders, getDesigns, type LocalUser } from "@/lib/auth/localAuth";

export default function DashboardPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const router = useRouter();
  const [user, setUser] = useState<LocalUser | null>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [designs, setDesigns] = useState<any[]>([]);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u) {
      router.push(`/${locale}/login`);
      return;
    }
    setUser(u);
    setOrders(getOrders());
    setDesigns(getDesigns());
  }, [locale, router]);

  if (!user) {
    return (
      <main className="min-h-screen bg-ink container-x py-16">
        <p className="text-text-secondary">Yuklanmoqda...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-ink container-x py-16">
      <div className="flex justify-between items-center mb-12">
        <div>
          <p className="text-accent-orange font-mono text-xs tracking-widest mb-2">KABINET</p>
          <h1 className="text-4xl font-bold tracking-tightest">Salom, {user.fullName}</h1>
          <p className="text-text-secondary text-sm mt-2">{user.email}</p>
        </div>
        <button
          onClick={() => {
            logoutLocal();
            router.push(`/${locale}`);
          }}
          className="border border-white/20 px-6 py-3 rounded-lg hover:border-red-500 hover:text-red-400 transition"
        >
          Chiqish
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Link href={`/${locale}/calculator`}
          className="bg-ink-2 border border-white/5 rounded-2xl p-8 hover:border-accent-orange transition">
          <h3 className="text-xl font-bold mb-2">Kalkulyator</h3>
          <p className="text-text-secondary text-sm">Narxni hisoblash</p>
        </Link>
        <Link href={`/${locale}/configurator`}
          className="bg-ink-2 border border-white/5 rounded-2xl p-8 hover:border-accent-orange transition">
          <h3 className="text-xl font-bold mb-2">3D Konstruktor</h3>
          <p className="text-text-secondary text-sm">Dizayn yaratish</p>
        </Link>
        <Link href={`/${locale}/portfolio`}
          className="bg-ink-2 border border-white/5 rounded-2xl p-8 hover:border-accent-orange transition">
          <h3 className="text-xl font-bold mb-2">Ishlarimiz</h3>
          <p className="text-text-secondary text-sm">Portfolio</p>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-ink-2 border border-white/5 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">Buyurtmalarim ({orders.length})</h2>
          {orders.length === 0 ? (
            <p className="text-text-secondary">Hozircha buyurtma yo'q.</p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((o) => (
                <div key={o.id} className="bg-ink-3 rounded-lg p-4 flex justify-between">
                  <div>
                    <p className="font-bold">{o.service}</p>
                    <p className="text-xs text-text-secondary">{o.createdAt}</p>
                  </div>
                  <p className="text-accent-orange font-bold">{o.total?.toLocaleString()} so'm</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-ink-2 border border-white/5 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">Saqlangan dizaynlar ({designs.length})</h2>
          {designs.length === 0 ? (
            <p className="text-text-secondary">Hozircha dizayn yo'q.</p>
          ) : (
            <div className="space-y-3">
              {designs.slice(0, 5).map((d) => (
                <div key={d.id} className="bg-ink-3 rounded-lg p-4">
                  <p className="font-bold">{d.name}</p>
                  <p className="text-xs text-text-secondary">{d.productType}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
