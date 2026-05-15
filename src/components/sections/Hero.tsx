import React from "react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden py-24 px-6 md:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Build Systems, Not Just Websites
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          The ultimate reusable full-stack operating system for modern developers and AI-assisted agencies.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button size="lg">Get Started</Button>
          <Button variant="ghost" size="lg">Learn More →</Button>
        </div>
      </div>
    </section>
  );
};
