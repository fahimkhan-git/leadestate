"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import Magnetic from "./advanced/Magnetic";
import { revealVariants, staggerContainer, transition } from "@/lib/animations";

const services = [
  {
    title: "Google Ads",
    desc: "Search, Display, and YouTube ads optimized for high-intent property leads.",
    image: "/google-ads.png",
    href: "/services/google-ads",
    color: "from-blue-600/20 to-gold/20",
  },
  {
    title: "Meta Ads",
    desc: "Precision-targeted campaigns on Facebook & Instagram for massive reach.",
    image: "/meta-ads.png",
    href: "/services/meta-ads",
    color: "from-purple-600/20 to-gold/20",
  },
  {
    title: "Website Development",
    desc: "High-converting microsites and landing pages tailored for real estate.",
    image: "/web-dev.png",
    href: "/services/web-development",
    color: "from-emerald-600/20 to-gold/20",
  },
  {
    title: "AI Video & Creatives",
    desc: "Stunning AI-generated ad creatives and reels that grab immediate attention.",
    image: "/ai-production.png",
    href: "/services/ai-creatives",
    color: "from-cyan-600/20 to-gold/20",
  },
  {
    title: "Lead Gen Funnels",
    desc: "Complete end-to-end systems from click to conversion for builders.",
    image: "/google-ads.png", // Reusing for variety
    href: "/services/funnels",
    color: "from-orange-600/20 to-gold/20",
  },
  {
    title: "E-commerce Ads",
    desc: "Scale your brands on Amazon and Flipkart with performance marketing.",
    image: "/web-dev.png", // Reusing for variety
    href: "/services/ecommerce-ads",
    color: "from-red-600/20 to-gold/20",
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-32 bg-black relative px-4 md:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header with Mask Reveal */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24"
        >
          <div className="max-w-3xl">
            <motion.span 
              variants={revealVariants}
              className="text-gold font-black uppercase tracking-[0.3em] text-[10px] mb-6 block"
            >
              Our Dynamic Ecosystem
            </motion.span>
            <motion.h2 
              variants={revealVariants}
              className="text-5xl md:text-7xl font-display font-black mb-8 leading-[0.95] tracking-tighter"
            >
              Dominate Your Market with <br />
              <span className="text-gold-gradient">Elite Digital Services</span>
            </motion.h2>
            <motion.p 
              variants={revealVariants}
              className="text-white/50 text-xl leading-relaxed max-w-2xl"
            >
              We don't just run ads; we build growth engines. Our strategies are engineered specifically for high-ticket industries like real estate.
            </motion.p>
          </div>
          <Magnetic strength={0.3}>
            <motion.div variants={revealVariants}>
              <Link href="/services" className="px-8 py-4 rounded-full glass-morphism border-gold/30 text-gold hover:bg-gold hover:text-black transition-all duration-500 flex items-center gap-2 font-black text-sm uppercase tracking-widest">
                View All Services <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          </Magnetic>
        </motion.div>

        {/* Services Grid with Pro Animation */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, i) => (
            <Magnetic key={i} strength={0.1}>
              <motion.div
                variants={revealVariants}
                data-cursor="VIEW"
                className="group relative h-[500px] rounded-[3rem] overflow-hidden glass-morphism border-white/5 premium-card-hover bg-black shadow-2xl"
              >
                {/* Image Background with Parallax Scale */}
                <div className="absolute inset-0 z-0">
                  <motion.div 
                    className="relative w-full h-full"
                    whileHover={{ scale: 1.1 }}
                    transition={transition}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover opacity-40 brightness-50 contrast-125"
                    />
                  </motion.div>
                  <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10`} />
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20 z-10`} />
                </div>

                {/* Content */}
                <div className="absolute inset-0 z-20 p-12 flex flex-col justify-end">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + (i * 0.05), ...transition }}
                  >
                    <h3 className="text-3xl md:text-4xl font-display font-black mb-4 leading-tight">
                      {service.title.split(" ").map((word, idx) => (
                         <span key={idx} className={idx === 1 ? "text-gold" : "text-white"}>{word} </span>
                      ))}
                    </h3>
                    <p className="text-white/60 mb-10 leading-relaxed font-medium text-lg">
                      {service.desc}
                    </p>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-3 text-sm font-black text-white hover:text-gold group-hover:gap-5 transition-all duration-500 uppercase tracking-widest"
                    >
                      Deep Dive <ArrowRight className="w-5 h-5 text-gold" />
                    </Link>
                  </motion.div>
                </div>

                {/* Glass Glow Utility */}
                <div className="absolute inset-0 glass-glow pointer-events-none" />
              </motion.div>
            </Magnetic>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
