"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for exploring the ecosystem.",
    features: ["Core Frontend Systems", "Basic DB Schemas", "Standard UI Kit", "Community Access"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$49",
    description: "Built for scaling startups and agencies.",
    features: ["Full AI Orchestration", "n8n Workflows", "Priority Deployment", "Advanced 3D/Motion"],
    cta: "Go Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Unrestricted power for large systems.",
    features: ["Dedicated Infrastructure", "Custom AI Training", "SLA Support", "Full Access"],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export const PricingSection = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the layer of infrastructure that fits your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col rounded-3xl p-8 transition-all ${
                tier.highlighted 
                ? "bg-primary text-primary-foreground shadow-2xl scale-105 z-10 border-2 border-primary" 
                : "bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold">{tier.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight">{tier.price}</span>
                  {tier.price !== "Custom" && <span className="text-sm font-semibold">/month</span>}
                </div>
                <p className={`mt-2 text-sm ${tier.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {tier.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className={`h-4 w-4 shrink-0 ${tier.highlighted ? "text-white" : "text-primary"}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full h-12 rounded-full font-bold ${
                  tier.highlighted 
                  ? "bg-white text-primary hover:bg-white/90" 
                  : "bg-primary text-primary-foreground"
                }`}
              >
                {tier.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
