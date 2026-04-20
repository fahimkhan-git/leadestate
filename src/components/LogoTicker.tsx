"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

const logos = [
  { name: "Google", color: "text-white" },
  { name: "Meta", color: "text-white" },
  { name: "Amazon", color: "text-white" },
  { name: "Flipkart", color: "text-white" },
  { name: "Shopify", color: "text-white" },
  { name: "Real Estate Inc", color: "text-white" },
];

export default function LogoTicker() {
  return (
    <div className="py-12 bg-black overflow-hidden border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <p className="text-center text-white/40 text-sm font-medium tracking-widest uppercase">
          Trusted by Industry Leaders & Brands
        </p>
      </div>
      <div className="flex relative items-center">
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex whitespace-nowrap gap-16 pr-16 items-center"
        >
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-default"
            >
              <span className={`text-2xl md:text-3xl font-display font-black tracking-tighter ${logo.color} opacity-40 hover:opacity-100 transition-opacity`}>
                {logo.name}
              </span>
            </div>
          ))}
        </motion.div>
        
        {/* Gradients to fade edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
      </div>
    </div>
  );
}
