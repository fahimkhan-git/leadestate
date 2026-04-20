"use client";

import React, { use } from "react";
import { motion, Variants } from "framer-motion";
import { 
  CheckCircle2, ArrowRight, Play, TrendingUp, 
  Target, Zap, Star, ShieldCheck, MessageCircle 
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const fadeInUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "circOut" } },
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const lpData: Record<string, any> = {
  "real-estate-leads": {
    title: "High-Quality Leads for Your Real Estate Projects",
    subtitle: "Stop wasting budget on junk leads. Get pre-qualified investors and homebuyers ready for site visits.",
    focus: "Real Estate",
    mainMetric: "1200+ Leads Generated",
    secondaryMetric: "₹0 - ₹200 CPL",
    cta: "Book Site Visit Audit",
  },
  "google-ads-service": {
    title: "Dominate Google Search with Expert Ad Management",
    subtitle: "Appear at the top for high-intent keywords. We manage ₹20L+ monthly spend with 5X+ ROI.",
    focus: "Google Ads",
    mainMetric: "5X+ Average ROI",
    secondaryMetric: "Certified Experts",
    cta: "Start Scaling Today",
  },
  "meta-ads-agency": {
    title: "Precision Meta Ads for Local & National Brands",
    subtitle: "Scale your sales on Facebook & Instagram with industry-leading creative and targeting strategies.",
    focus: "Meta Ads",
    mainMetric: "8K+ Sales Impact",
    secondaryMetric: "UGC Ad Specialists",
    cta: "Expand Your Reach",
  },
};

export default function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const data = lpData[resolvedParams.slug];

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-gold selection:text-black">
      {/* Dynamic Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center glass-morphism border-b border-white/5">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center font-bold text-black text-lg">LE</div>
          <span className="font-display font-bold tracking-tight">LEAD<span className="text-gold">ESTATE</span></span>
        </Link>
        <Link href="https://wa.me/919876543210" className="px-6 py-2 rounded-full bg-[#25D366] text-white text-sm font-black flex items-center gap-2 hover:scale-105 transition-all">
          <MessageCircle size={18} /> Chat with Specialist
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex-1 text-center lg:text-left"
          >
            <motion.span variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full glass-morphism text-gold text-xs font-black tracking-widest uppercase mb-8 border border-gold/20">
              <Star size={12} className="inline mr-2 fill-gold" /> Performance Marketing for {data.focus}
            </motion.span>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-display font-black leading-none mb-8 tracking-tighter">
              {data.title.split(' ').map((word: string, i: number) => (
                <span key={i} className={word.toLowerCase() === "leads" || word.toLowerCase() === "ads" || word.toLowerCase() === "roi" ? "text-gold-gradient" : ""}>
                   {word}{" "}
                </span>
              ))}
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white/50 mb-12 max-w-2xl font-medium leading-relaxed">
              {data.subtitle}
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
               <Link href="#form" className="px-10 py-5 bg-gold text-black font-black text-xl rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all flex items-center gap-3">
                 {data.cta} <ArrowRight />
               </Link>
               <div className="flex items-center gap-4 text-white/60 font-bold px-4">
                  <ShieldCheck className="text-gold" /> 100% Data Confidentiality
               </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="flex-1 relative w-full lg:w-auto"
          >
            <div className="absolute -inset-10 bg-gold/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="relative glass-morphism p-10 lg:p-14 rounded-[3.5rem] border border-gold/30 shadow-2xl">
               <div className="grid grid-cols-2 gap-8 mb-12">
                  <div className="text-center">
                     <p className="text-xs font-black uppercase tracking-widest text-white/40 mb-2">Primary Impact</p>
                     <p className="text-4xl font-black text-white">{data.mainMetric.split(' ')[0]}</p>
                     <p className="text-sm font-bold text-gold">{data.mainMetric.split(' ').slice(1).join(' ')}</p>
                  </div>
                  <div className="text-center border-l border-white/10">
                     <p className="text-xs font-black uppercase tracking-widest text-white/40 mb-2">Efficiency</p>
                     <p className="text-4xl font-black text-white">{data.secondaryMetric.split(' ')[0]}</p>
                     <p className="text-sm font-bold text-gold">{data.secondaryMetric.split(' ').slice(1).join(' ')}</p>
                  </div>
               </div>
               <div className="space-y-6">
                  {["Real-Time Dashboard Access", "Lead Scrubbing & Filtering", "Custom Creative Strategy"].map((t, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + (i * 0.1) }} className="flex items-center gap-4 bg-white/5 p-5 rounded-2xl border border-white/5 font-bold">
                       <CheckCircle2 className="text-gold" /> {t}
                    </motion.div>
                  ))}
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-[#050505] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 overflow-hidden">
          <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
             {["GOOGLE PARTNER", "META PARTNER", "FORBES IND", "CLUTCH TOP 10"].map((l, i) => (
               <span key={i} className="text-2xl font-black italic tracking-widest text-white">{l}</span>
             ))}
          </div>
        </div>
      </section>

      {/* Conversion Section */}
      <section id="form" className="py-24 px-4 md:px-8 bg-black relative">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
             <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 italic">Secure Your <span className="text-gold-gradient">Market Share</span></h2>
             <p className="text-white/40 text-xl font-medium">Limited bandwidth: We only work with 5 new partners monthly to ensure peak ROI.</p>
          </motion.div>
          <div className="glass-morphism p-10 lg:p-16 rounded-[4rem] border border-white/10 shadow-3xl">
             <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-xl font-bold focus:border-gold transition-all" />
                <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-xl font-bold focus:border-gold transition-all" />
                <input type="email" placeholder="Business Email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-xl font-bold focus:border-gold transition-all md:col-span-2" />
                <div className="md:col-span-2 py-4">
                   <p className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-4">Project Type</p>
                   <div className="flex flex-wrap gap-3">
                      {["Residential", "Commercial", "Plots", "Luxury"].map((t) => (
                        <button type="button" key={t} className="px-6 py-2 border border-white/10 rounded-full text-xs font-black hover:bg-gold hover:text-black transition-all">{t}</button>
                      ))}
                   </div>
                </div>
                <button className="md:col-span-2 py-6 bg-gold-gradient text-black font-black text-2xl rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_50px_rgba(212,175,55,0.4)]">
                   Send Strategy Inquiry
                </button>
             </form>
          </div>
        </div>
      </section>

      {/* Stick Footer LP */}
      <footer className="py-12 border-t border-white/5 text-center text-white/20 text-xs font-bold tracking-widest uppercase">
         © 2026 Lead Estate Performance Marketing Agency • All Rights Reserved
      </footer>
    </main>
  );
}
