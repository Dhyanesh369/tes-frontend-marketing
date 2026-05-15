"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export const InteractiveHero = () => {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-background px-6 py-24">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] animate-pulse rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] animate-pulse rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            v1.0 | The Future of Engineering
          </span>
          
          <h1 className="mt-8 text-6xl font-bold tracking-tight sm:text-8xl bg-gradient-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            Build Faster. <br /> Scale Smarter.
          </h1>
          
          <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            TES-OS is the modular infrastructure layer that transforms complex full-stack development into a seamless assembly process. Engineered for agencies, startups, and AI-first teams.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="h-14 px-10 text-lg rounded-full">
              Get Started Free
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-10 text-lg rounded-full backdrop-blur-sm">
              Watch Demo
            </Button>
          </div>
        </motion.div>

        {/* Floating Interactive Elements */}
        <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: "Modular", icon: "📦" },
            { label: "AI-Ready", icon: "🤖" },
            { label: "Scalable", icon: "🚀" },
            { label: "Cloud-Native", icon: "☁️" }
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              <span className="text-3xl mb-2">{item.icon}</span>
              <span className="text-sm font-semibold">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
