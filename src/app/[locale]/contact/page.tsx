"use client";

import { useState } from "react";
import { saveOrder, getCurrentUser } from "@/lib/auth/localAuth";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const user = getCurrentUser();

    const payload = {
      orderId: crypto.randomUUID().slice(0, 8).toUpperCase(),
      customerName: String(fd.get("name")),
      phone: String(fd.get("phone")),
      service: String(fd.get("service")),
      total: 0,
      message: String(fd.get("message") || ""),
    };

    saveOrder({ ...payload, status: "NEW" });

    try {
      await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}

    setSent(true);
    setLoading(false);
  }

  return (
    <main className="container-x py-16">
      <div className="max-w-2xl mx-auto">
        <p className="text-accent-orange font-mono text-xs tracking-widest mb-2">ALOQA</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tightest mb-4">
          Loyihani boshlash
        </h1>
        <p className="text-text-secondary mb-10">
          Formani to'ldiring — biz tez orada siz bilan bog'lanamiz.
        </p>

        {sent ? (
          <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-8 text-center">
            <p className="text-2xl font-bold mb-2">✅ Yuborildi!</p>
            <p className="text-text-secondary">Tez orada siz bilan bog'lanamiz.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="bg-ink-2 border border-white/5 rounded-2xl p-8 space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-sm text-text-secondary">Ismingiz</label>
                <input name="name" required
                  className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange" />
              </div>
              <div>
                <label className="text-sm text-text-secondary">Telefon</label>
                <input name="phone" required placeholder="+998..."
                  className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange" />
              </div>
            </div>

            <div>
              <label className="text-sm text-text-secondary">Xizmat turi</label>
              <select name="service" required
                className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange">
                <option>Banner bosma</option>
                <option>Alucobond reklama</option>
                <option>3D hajmli harflar</option>
                <option>Yoritilgan lavhalar</option>
                <option>LED reklama</option>
                <option>Boshqa</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-text-secondary">Xabar</label>
              <textarea name="message" rows={4}
                className="w-full mt-2 bg-ink-3 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-orange"
                placeholder="Loyiha haqida qisqacha..." />
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-accent-orange text-ink font-bold py-4 rounded-lg hover:bg-accent-amber transition disabled:opacity-50">
              {loading ? "Yuborilmoqda..." : "Yuborish"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
