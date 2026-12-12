import type { Metadata } from "next";
import PricingPage from "@/components/pricing/PricingPage";
import { PRICING } from "@/lib/content/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: PRICING.hero.text,
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return <PricingPage />;
}
