"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Zap, 
  Shield, 
  Cpu, 
  Globe, 
  Layers, 
  Terminal 
} from "lucide-react";

const features = [
  {
    title: "Instant Assembly",
    description: "Modular components that snap together with zero integration friction.",
    icon: Zap,
    color: "text-yellow-500",
  },
  {
    title: "AI Orchestration",
    description: "Pre-built prompt chains and agent workflows for intelligent logic.",
    icon: Cpu,
    color: "text-purple-500",
  },
  {
    title: "Secure by Design",
    description: "Built-in RLS policies and auth guards at the database engine level.",
    icon: Shield,
    color: "text-green-500",
  },
  {
    title: "Global Edge",
    description: "Edge-optimized runtime for millisecond-fast response times worldwide.",
    icon: Globe,
    color: "text-blue-500",
  },
  {
    title: "Layered Architecture",
    description: "Clean separation of concerns for scalable, maintainable engineering.",
    icon: Layers,
    color: "text-pink-500",
  },
  {
    title: "DevOps Automated",
    description: "One-click deployment with pre-configured Docker and CI/CD pipelines.",
    icon: Terminal,
    color: "text-orange-500",
  },
];

export const FeatureGrid = () => {
  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Engineered for Excellence
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every system in TES-OS is built to solve specific, complex problems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:bg-white/10"
            >
              <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ${feature.color}`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
              
              {/* Decorative corner light */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5 blur-2xl transition-all group-hover:bg-primary/20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
