"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import Link from "next/link";
import Magnetic from "./advanced/Magnetic";
import { revealVariants, staggerContainer, transition, imageScaleVariants, maskRevealVariants } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* Cinematic Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        variants={imageScaleVariants}
        initial="hidden"
        animate="visible"
      >
        <Image
          src="/hero-bg.png"
          alt="Luxury Real Estate"
          fill
          className="object-cover opacity-50 brightness-[0.7] grayscale-[0.2]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
      </motion.div>

      <div className="container mx-auto px-4 md:px-8 relative z-20">
        <motion.div 
          className="max-w-5xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Badge Reveal */}
          <motion.div variants={revealVariants}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism text-gold text-[10px] font-black tracking-[0.3em] uppercase mb-8 border-gold/20">
              <Sparkles size={14} className="animate-pulse" /> #1 Growth Partner for Real Estate
            </span>
          </motion.div>

          {/* Heading with Mask Reveal */}
          <motion.h1 
            variants={maskRevealVariants}
            className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.9] mb-10 tracking-tighter"
          >
            Scale Your <br /> 
            <span className="text-gold-gradient">Ecosystem</span> <br />
            with <span className="text-white/20 hover:text-white transition-colors duration-1000 cursor-default">Precision.</span>
          </motion.h1>

          {/* Description Reveal */}
          <motion.p 
            variants={revealVariants}
            className="text-xl md:text-2xl text-white/50 max-w-2xl mb-14 leading-relaxed font-medium"
          >
            We engineer high-performance marketing stacks that generate qualified property leads and maximize ROI through data-driven AI creatives.
          </motion.p>

          {/* Action Buttons with Magnetic Effects */}
          <motion.div
            variants={revealVariants}
            className="flex flex-col sm:flex-row gap-8 items-start sm:items-center"
          >
            <Magnetic strength={0.2}>
              <Link
                href="/contact"
                data-cursor="GO"
                className="group px-12 py-6 rounded-full bg-gold-gradient text-black font-black text-xl flex items-center gap-4 hover:scale-105 hover:shadow-[0_0_60px_rgba(212,175,55,0.5)] transition-all active:scale-95 shadow-2xl relative overflow-hidden"
              >
                Start Your Strategy Call
                <ArrowRight className="group-hover:translate-x-3 transition-transform duration-500" />
              </Link>
            </Magnetic>
            
            <Magnetic strength={0.4}>
              <Link
                href="/case-studies"
                data-cursor="VIEW"
                className="flex items-center gap-6 text-white hover:text-gold transition-all duration-500 font-black group px-10 py-6 glass-morphism rounded-full border-white/10 hover:border-gold/40"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold group-hover:text-black transition-all duration-500">
                  <Play className="fill-current" size={18} />
                </div>
                The Portfolio
              </Link>
            </Magnetic>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={revealVariants}
            className="mt-24 flex items-center gap-6"
          >
            <div className="flex -space-x-5">
              {[1, 2, 3, 4].map((i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -5, zIndex: 10 }}
                  className="w-14 h-14 rounded-full border-2 border-black bg-gray-900 overflow-hidden shadow-xl"
                >
                  <Image
                    src={`https://ui-avatars.com/api/?name=U${i}&background=D4AF37&color=000`}
                    alt="User"
                    width={56}
                    height={56}
                  />
                </motion.div>
              ))}
            </div>
            <div>
              <p className="text-white/40 font-black uppercase tracking-[0.2em] text-[10px] mb-1">Standard of Excellence</p>
              <p className="text-white font-bold text-lg leading-none">Trusted by 500+ Luxury Brands</p>
              <div className="flex items-center gap-1 text-gold mt-2">
                {"★★★★★".split("").map((s, i) => (
                  <motion.span 
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.5 + (i * 0.1) }}
                  >
                    {s}
                  </motion.span>
                ))}
                <span className="text-white/40 ml-2 font-medium text-sm">Audited Performance</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Modern Background Accents */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 right-0 w-1/3 h-1/2 bg-gold/5 blur-[150px] rounded-full pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
          y: [0, -50, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-gold/5 blur-[150px] rounded-full pointer-events-none" 
      />
    </section>
  );
}
