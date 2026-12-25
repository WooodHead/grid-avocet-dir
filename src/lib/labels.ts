import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";

export function categoryLabel(cat: CategoryId, m: Messages): string {
  if (cat === "nocode-app-builders") return m.catApps;
  if (cat === "internal-tools") return m.catInternal;
  if (cat === "client-portals") return m.catPortals;
  if (cat === "spreadsheet-databases") return m.catTables;
  return m.catForms;
}

export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}

export function unitLabel(unit: RateCard["unit"] | "oss" | "quote", m: Messages): string {
  if (unit === "dual_seat") return m.unitDualSeat;
  if (unit === "per_builder") return m.unitPerBuilder;
  if (unit === "per_user") return m.unitPerUser;
  if (unit === "flat_tier") return m.unitFlatTier;
  if (unit === "oss") return m.modelOss;
  return m.unitQuote;
}
