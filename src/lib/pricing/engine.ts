import { z } from "zod";

export const UnitSchema = z.enum(["mm", "cm", "m"]);
export type Unit = z.infer<typeof UnitSchema>;

export const toMeters = (v: number, u: Unit): number => {
  if (u === "mm") return v / 1000;
  if (u === "cm") return v / 100;
  return v;
};

export const CalcInputSchema = z.object({
  serviceSlug: z.string(),
  materialSlug: z.string(),
  width: z.number().positive().max(50000),
  height: z.number().positive().max(50000),
  unit: UnitSchema.default("mm"),
  quantity: z.number().int().positive().max(10000).default(1),
  thickness: z.number().min(0).max(500).optional(),
  installation: z.boolean().default(false),
  design: z.boolean().default(false),
  lighting: z.boolean().default(false),
});

export type CalcInput = z.infer<typeof CalcInputSchema>;

export interface PricingRule {
  basePrice: number;
  perM2: number;
  perUnit: number;
  setupFee: number;
  installationPerM2?: number;
  designFee?: number;
  lightingPerM2?: number;
}

export function calculatePrice(input: CalcInput, rule: PricingRule) {
  const w = toMeters(input.width, input.unit);
  const h = toMeters(input.height, input.unit);
  const areaM2 = +(w * h).toFixed(4);
  const areaTotal = areaM2 * input.quantity;

  const basePrice =
    areaTotal * rule.perM2 +
    input.quantity * rule.perUnit +
    rule.basePrice +
    rule.setupFee;
  const installationCost = input.installation
    ? areaTotal * (rule.installationPerM2 ?? 0)
    : 0;
  const designCost = input.design ? rule.designFee ?? 0 : 0;
  const lightingCost = input.lighting
    ? areaTotal * (rule.lightingPerM2 ?? 0)
    : 0;
  const subtotal = basePrice + installationCost + designCost + lightingCost;
  const discount = subtotal > 5_000_000 ? subtotal * 0.05 : 0;
  const total = Math.max(0, Math.round(subtotal - discount));

  return {
    areaM2,
    basePrice: Math.round(basePrice),
    installationCost: Math.round(installationCost),
    designCost: Math.round(designCost),
    lightingCost: Math.round(lightingCost),
    subtotal: Math.round(subtotal),
    discount: Math.round(discount),
    total,
    currency: "UZS" as const,
    calculatedAt: new Date().toISOString(),
    breakdown: [
      { label: "Asosiy narx", amount: Math.round(basePrice) },
      { label: "O'rnatish", amount: Math.round(installationCost) },
      { label: "Dizayn", amount: Math.round(designCost) },
      { label: "Yoritish", amount: Math.round(lightingCost) },
      { label: "Chegirma", amount: -Math.round(discount) },
    ],
  };
}
