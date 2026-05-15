import { InteractiveHero } from "@/components/sections/InteractiveHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PricingSection } from "@/components/sections/PricingSection";
import { UtilityPill } from "@/components/layout/UtilityPill";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-primary selection:text-primary-foreground">
      {/* Premium Floating Navigation */}
      <UtilityPill />

      {/* Hero: Emotional Hook */}
      <InteractiveHero />
      
      {/* Features: Rational Proof */}
      <FeatureGrid />
      
      {/* Pricing: Conversion Mechanism */}
      <PricingSection />
      
      <footer className="py-12 border-t border-white/5 text-center text-sm text-muted-foreground">
        © 2026 TES-OS Infrastructure Layer. All systems nominal.
      </footer>
    </main>
  );
}
