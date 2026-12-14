import { siteConfig } from "./site-config";

export type PricingPlan = {
  key: string;
  title: string;
  price: string;
  note: string;
  highlight: boolean;
};

export const pricingPlans: PricingPlan[] = [
  { key: "short", ...siteConfig.pricing.short, highlight: false },
  { key: "full", ...siteConfig.pricing.full, highlight: true },
  { key: "weekend", ...siteConfig.pricing.weekend, highlight: false },
];
