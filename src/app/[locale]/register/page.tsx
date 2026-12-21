"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerLocal } from "@/lib/auth/localAuth";

export default function RegisterPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const res = registerLocal(
      String(fd.get("fullName")),
      String(fd.get("email")),
      String(fd.get("password"))
    );
    if (res.error) {
      setError(res.error);
      setLoading(false);
      return;
    }
    router.push(`/${locale}/dashboard`);
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-5 bg-ink">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <p className="text-accent-orange font-mono text-xs tracking-widest mb-3">
            GUZOR TASHQI REKLAMA
          </p>
          <h1 className="text-4xl font-bold tracking-tightest">Ro'yxatdan o'tish</h1>
        </div>

        <form onSubmit={onSubmit} className="bg-ink-2 border border-white/5 rounded-2xl p-8 space-y-5">
          <div>
            <label className="text-sm text-text-secondary">To'liq ism</label>
            <input name="fullName" type="text" required minLength={2}
              className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange"
              placeholder="Ism Familiya" />
          </div>
          <div>
            <label className="text-sm text-text-secondary">Email</label>
            <input name="email" type="email" required
              className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange"
              placeholder="email@example.com" />
          </div>
          <div>
            <label className="text-sm text-text-secondary">Parol</label>
            <input name="password" type="password" required minLength={6}
              className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange"
              placeholder="Kamida 6 belgi" />
          </div>

          {error && (
            <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}
            className="w-full bg-accent-orange text-ink font-bold py-3 rounded-lg hover:bg-accent-amber transition disabled:opacity-50">
            {loading ? "Yaratilmoqda..." : "Ro'yxatdan o'tish"}
          </button>

          <p className="text-center text-sm text-text-secondary">
            Hisobingiz bormi?{" "}
            <Link href={`/${locale}/login`} className="text-accent-orange hover:underline">
              Kirish
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
