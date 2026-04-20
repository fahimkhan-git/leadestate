"use client";

import React from "react";
import { motion } from "framer-motion";
import Magnetic from "./advanced/Magnetic";
import { revealVariants, staggerContainer } from "@/lib/animations";

const stats = [
  { label: "Leads Generated", value: "5000+", sub: "High Quality Property Leads" },
  { label: "Managed Ad Spend", value: "₹50L+", sub: "Optimized for Maximum ROI" },
  { label: "Average ROI", value: "3X–7X", sub: "Calculated Performance" },
  { label: "Successful Campaigns", value: "100+", sub: "Real Estate & Beyond" },
];

export default function Results() {
  return (
    <section className="py-32 bg-[#050505] border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {stats.map((stat, i) => (
            <Magnetic key={i} strength={0.25}>
              <motion.div
                variants={revealVariants}
                className="flex flex-col items-center text-center group py-8 px-6 rounded-[2rem] glass-morphism border-white/5 bg-gradient-to-br from-white/[0.01] to-transparent hover:border-gold/20 transition-all duration-700"
                data-cursor="ROI"
              >
                <h3 className="text-6xl md:text-8xl font-display font-black text-gold-gradient mb-4 group-hover:scale-105 transition-transform duration-1000 tracking-tighter">
                  {stat.value}
                </h3>
                <p className="text-white font-black mb-2 tracking-tight text-xl uppercase tracking-widest">{stat.label}</p>
                <p className="text-white/20 text-[10px] uppercase tracking-[0.4em] font-black">{stat.sub}</p>
              </motion.div>
            </Magnetic>
          ))}
        </motion.div>
      </div>
      
      {/* Dynamic Background Glows */}
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.2, 0.1],
          scale: [1, 1.2, 1] 
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gold/5 blur-[150px] pointer-events-none" 
      />
    </section>
  );
}
