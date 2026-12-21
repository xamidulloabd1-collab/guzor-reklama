import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import path from "path";
import fs from "fs";

export const locales = ["uz", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uz";

export default getRequestConfig(async ({ locale }) => {
  if (!locales.includes(locale as Locale)) notFound();

  const filePath = path.join(process.cwd(), "messages", `${locale}.json`);
  const messages = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  return { messages };
});
