"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, Variants } from "framer-motion";
import { 
  Search, Facebook, Layout, Video, Target, ShoppingBag, 
  ArrowRight, CheckCircle2, TrendingUp, Sparkles 
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    id: "google-ads",
    title: "Google Ads",
    desc: "Search, Display, and YouTube ads optimized for high-intent property leads.",
    icon: Search,
    color: "from-blue-600/20 to-blue-400/20",
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    desc: "Precision-targeted campaigns on Facebook & Instagram for massive reach.",
    icon: Facebook,
    color: "from-purple-600/20 to-pink-400/20",
  },
  {
    id: "web-development",
    title: "Web Development",
    desc: "High-converting microsites and landing pages tailored for real estate.",
    icon: Layout,
    color: "from-orange-600/20 to-yellow-400/20",
  },
  {
    id: "ai-creatives",
    title: "AI Video & Creatives",
    desc: "Stunning AI-generated ad creatives and reels that grab direct attention.",
    icon: Video,
    color: "from-cyan-600/20 to-blue-400/20",
  },
  {
    id: "funnels",
    title: "Lead Gen Funnels",
    desc: "Complete end-to-end systems from initial click to builder conversion.",
    icon: Target,
    color: "from-red-600/20 to-orange-400/20",
  },
  {
    id: "ecommerce-ads",
    title: "E-commerce Ads",
    desc: "Scale your brands on Amazon and Flipkart with performance marketing.",
    icon: ShoppingBag,
    color: "from-green-600/20 to-emerald-400/20",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "circOut", // Custom cubic-bezier for premium feel
    },
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-48 pb-24 px-4 md:px-8 overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-center mb-24"
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-morphism text-gold text-xs font-bold tracking-widest uppercase mb-8"
            >
              <Sparkles size={14} /> Our Ecosystem
            </motion.span>
            <h1 className="text-6xl md:text-8xl font-display font-bold mb-8 leading-none">
              Services Built for <br />
              <span className="text-gold-gradient">Exponential Growth</span>
            </h1>
            <p className="text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              We don't just run ads. We engineer high-performance ecosystems designed specifically for high-ticket industries like real estate.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="group relative"
              >
                <Link href={`/services/${service.id}`}>
                  <div className={`h-full glass-morphism p-10 rounded-[2.5rem] border border-white/5 premium-card-hover bg-gradient-to-br ${service.color} hover:border-gold/30`}>
                    <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-8 group-hover:scale-110 group-hover:bg-gold group-hover:text-black transition-all duration-500">
                      <service.icon size={32} />
                    </div>
                    <h3 className="text-3xl font-display font-bold mb-4">{service.title}</h3>
                    <p className="text-white/60 mb-10 leading-relaxed text-lg">
                      {service.desc}
                    </p>
                    <div className="flex items-center gap-2 text-gold font-bold group-hover:gap-4 transition-all">
                      Learn More <ArrowRight size={20} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gold/5 blur-[150px] -mr-32 -mt-32 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gold/5 blur-[150px] -ml-32 -mb-32 pointer-events-none" />
      </section>

      {/* Integration Section */}
      <section className="py-24 px-4 md:px-8 border-t border-white/5 relative bg-[#050505]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
             <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
               One Partner. <br />
               <span className="text-gold-gradient">Full Funnel Control.</span>
             </h2>
             <div className="space-y-6">
                {[
                  "Eliminate communication gaps between teams",
                  "Unified data tracking across all platforms",
                  "Consistent brand voice in every creative",
                  "Single point of accountability for ROI"
                ].map((text, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 text-white/70"
                  >
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-lg font-medium">{text}</span>
                  </motion.div>
                ))}
             </div>
          </div>
          <div className="flex-1">
            <div className="glass-morphism p-12 rounded-[3rem] border border-gold/20 text-center">
              <TrendingUp className="text-gold mx-auto mb-8" size={64} />
              <h3 className="text-3xl font-bold mb-6">Ready for Audit?</h3>
              <p className="text-white/50 mb-10 text-lg">We'll analyze your current marketing performance and show you exactly where the gaps are.</p>
              <Link href="/contact" className="inline-block px-12 py-5 bg-gold-gradient text-black font-extrabold rounded-full text-xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                 Get Free Marketing Audit
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
