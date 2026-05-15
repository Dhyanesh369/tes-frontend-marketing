"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Layers, 
  Cpu, 
  MessageSquare, 
  Menu 
} from "lucide-react";
import { cn } from "@/lib/utils";

export const UtilityPill = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Hide on scroll down
      } else {
        setIsVisible(true); // Show on scroll up
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { icon: Home, label: "Home" },
    { icon: Layers, label: "Features" },
    { icon: Cpu, label: "Tech" },
    { icon: MessageSquare, label: "AI" },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0, x: "-50%" }}
          animate={{ y: 0, opacity: 1, x: "-50%" }}
          exit={{ y: 100, opacity: 0, x: "-50%" }}
          className="fixed bottom-8 left-1/2 z-50 flex items-center gap-2 rounded-full border border-white/20 bg-black/40 p-2 backdrop-blur-2xl shadow-2xl"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              className="group relative flex h-12 w-12 items-center justify-center rounded-full transition-all hover:bg-white/10"
            >
              <item.icon className="h-5 w-5 text-white/70 transition-colors group-hover:text-white" />
              <span className="absolute -top-10 scale-0 rounded-md bg-white px-2 py-1 text-[10px] font-bold uppercase text-black transition-all group-hover:scale-100">
                {item.label}
              </span>
            </button>
          ))}
          
          <div className="h-8 w-[1px] bg-white/10 mx-1" />
          
          <button className="flex h-12 px-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-black uppercase tracking-widest hover:brightness-110">
            Launch OS
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
