"use client";

export interface LocalUser {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
  role: "customer" | "admin";
}

const USER_KEY = "guzor_user";
const ORDERS_KEY = "guzor_orders";
const DESIGNS_KEY = "guzor_designs";

export function getCurrentUser(): LocalUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function registerLocal(fullName: string, email: string, password: string) {
  if (typeof window === "undefined") return { error: "No window" };
  const users = getAllUsers();
  if (users.find((u) => u.email === email)) {
    return { error: "Bu email allaqachon ro'yxatdan o'tgan" };
  }
  const user: LocalUser = {
    id: crypto.randomUUID(),
    fullName,
    email,
    createdAt: new Date().toISOString(),
    role: "customer",
  };
  const newUsers = [...users, { ...user, password }];
  localStorage.setItem("guzor_users", JSON.stringify(newUsers));
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return { user };
}

export function loginLocal(email: string, password: string) {
  if (typeof window === "undefined") return { error: "No window" };
  const users = getAllUsers();
  const found = users.find((u) => u.email === email && u.password === password);
  if (!found) return { error: "Email yoki parol noto'g'ri" };
  const { password: _pw, ...user } = found;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return { user: user as LocalUser };
}

export function logoutLocal() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(USER_KEY);
}

function getAllUsers(): Array<LocalUser & { password: string }> {
  try {
    const raw = localStorage.getItem("guzor_users");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: any) {
  if (typeof window === "undefined") return;
  const orders = getOrders();
  orders.unshift({ ...order, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function getOrders() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveDesign(design: any) {
  if (typeof window === "undefined") return;
  const designs = getDesigns();
  designs.unshift({ ...design, id: crypto.randomUUID(), createdAt: new Date().toISOString() });
  localStorage.setItem(DESIGNS_KEY, JSON.stringify(designs));
}

export function getDesigns() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(DESIGNS_KEY) || "[]");
  } catch {
    return [];
  }
}
