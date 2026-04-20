"use client";

import React, { use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Search, Facebook, Layout, Video, Target, ShoppingBag, 
  CheckCircle2, ArrowRight, TrendingUp, BarChart3, Zap 
} from "lucide-react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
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
      staggerChildren: 0.15,
    },
  },
};

const serviceData: Record<string, any> = {
  "google-ads": {
    title: "Google Ads Management",
    headline: "Dominate Google Search and YouTube",
    desc: "Scale your business with high-intent leads from Google. Our certified experts build and optimize campaigns that actually convert.",
    icon: Search,
    features: [
      "Search Ads (High Intent Leads)",
      "Display Ads (Brand Awareness)",
      "YouTube Ads (Video Marketing)",
      "Remarketing Campaigns (Dynamic Retargeting)",
      "Keyword & Competitor Analysis",
      "Conversion Tracking Setup",
    ],
    stats: { leads: "3000+", roi: "4.5X", budget: "₹20L+" },
  },
  "meta-ads": {
    title: "Meta Ads Mastery",
    headline: "Scale on Facebook & Instagram",
    desc: "Stop scrolling, start selling. We create thumb-stopping creative strategies and audience targeting that drives revenue.",
    icon: Facebook,
    features: [
      "Lead Generation Campaigns",
      "Creative Strategy & Testing",
      "Advanced Audience Targeting",
      "Retargeting Funnel Implementation",
      "Lookalike Audience Scaling",
      "Catalog Ads for E-commerce",
    ],
    stats: { leads: "2200+", roi: "5.1X", budget: "₹15L+" },
  },
  "web-development": {
    title: "Website Development",
    headline: "High-Converting Digital Assets",
    desc: "Your website should be your best salesperson. We build fast, premium, and SEO-optimized sites that convert visitors into leads.",
    icon: Layout,
    features: [
      "High-Converting Landing Pages",
      "Premium Corporate Websites",
      "Real Estate Microsites",
      "SEO & Page Speed Optimization",
      "UX/UI for Higher Conversions",
      "CRM & Lead Form Integration",
    ],
    stats: { leads: "10K+ Sessions", roi: "N/A", budget: "ROI focus" },
  },
  "ai-creatives": {
    title: "AI Video & Creatives",
    headline: "The Future of Advertising",
    desc: "Stand out with AI-generated videos and visuals. We leverage cutting-edge AI to produce assets that outperform traditional content.",
    icon: Video,
    features: [
      "AI-Generated Video Ads",
      "High-Impact Poster/Banner Design",
      "Social Media Content (Reels/Shorts)",
      "Automated Video Personalization",
      "Professional Voiceover AI",
      "Dynamic Creative Optimization",
    ],
    stats: { leads: "Engagement +200%", roi: "3X faster", budget: "Innovation" },
  },
  "ecommerce-ads": {
    title: "E-commerce Performance",
    headline: "Scale on Amazon & Flipkart",
    desc: "Dominate the marketplaces. We optimize your listings and run ads that drive sales on India's biggest e-commerce platforms.",
    icon: ShoppingBag,
    features: [
      "Amazon PPC Management",
      "Flipkart Ads Strategy",
      "Product Listing Optimization",
      "Review & Rating Management",
      "Inventory-Linked Scaling",
      "Omnichannel Sales Tracking",
    ],
    stats: { leads: "₹5Cr+ Sales", roi: "6.2X", budget: "₹50L+" },
  },
};

export async function generateStaticParams() {
  return Object.keys(serviceData).map((id) => ({
    id: id,
  }));
}

export default function ServicePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const data = serviceData[resolvedParams.id];

  if (!data) {
    notFound();
  }

  const Icon = data.icon;

  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      {/* Hero */}
      <section className="pt-48 pb-24 px-4 md:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex-1"
          >
            <motion.div 
              variants={fadeInUp}
              className="w-24 h-24 bg-gold/10 rounded-[2rem] flex items-center justify-center text-gold mb-10 border border-gold/20"
            >
              <Icon size={48} />
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-8xl font-display font-extrabold mb-8 leading-none"
            >
              {data.title}
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-3xl lg:text-4xl font-light text-gold-gradient mb-10 leading-tight"
            >
              {data.headline}
            </motion.p>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-white/50 leading-relaxed mb-16 max-w-2xl font-medium"
            >
              {data.desc}
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link
                href="/contact"
                className="inline-flex px-12 py-5 bg-gold-gradient text-black font-black rounded-full text-xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(212,175,55,0.4)]"
              >
                Start Your Campaign <ArrowRight className="ml-2" />
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="flex-1 relative group w-full"
          >
            <div className="absolute -inset-10 bg-gold/10 blur-[120px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative glass-morphism p-10 lg:p-16 rounded-[4rem] border border-white/10 aspect-square flex flex-col justify-center items-center shadow-2xl">
               <Icon size={180} className="text-gold opacity-[0.03] absolute blur-xl group-hover:blur-3xl transition-all duration-1000" />
               <h3 className="text-3xl font-display font-bold mb-12 text-center text-gold">Key Components</h3>
               <div className="grid grid-cols-1 gap-6 w-full">
                 {data.features.slice(0, 4).map((f: string, i: number) => (
                   <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                    className="flex items-center gap-6 bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-gold/30 transition-all font-bold text-lg"
                   >
                     <CheckCircle2 className="text-gold shrink-0" size={24} />
                     <span className="text-white/80">{f}</span>
                   </motion.div>
                 ))}
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Results / Stats Upgrade */}
      <section className="py-24 px-4 md:px-8 border-y border-white/5 bg-[#050505] relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-16"
          >
            {[
              { label: "Performance Metric", value: data.stats.leads, icon: TrendingUp },
              { label: "Expected ROI", value: data.stats.roi, icon: BarChart3 },
              { label: "Campaign Scale", value: data.stats.budget, icon: Zap },
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="flex flex-col items-center text-center group"
              >
                <div className="text-gold mb-6 group-hover:scale-125 transition-transform duration-500">
                  <stat.icon size={40} />
                </div>
                <h4 className="text-5xl md:text-6xl font-black text-white mb-3 tracking-tighter">{stat.value}</h4>
                <p className="text-white/40 uppercase tracking-[0.2em] text-xs font-black italic">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Full Feature List Upgrade */}
      <section className="py-32 px-4 md:px-8 relative">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-20"
          >
            Strategic <span className="text-gold">Breakdown</span>
          </motion.h2>
          <motion.div 
             variants={staggerContainer}
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-100px" }}
             className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
          >
            {data.features.map((feature: string, i: number) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="flex gap-6 p-8 glass-morphism rounded-[2rem] border-white/5 hover:border-gold/20 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0 font-black italic group-hover:bg-gold group-hover:text-black transition-all">
                  {i + 1}
                </div>
                <p className="text-white/80 font-bold text-lg leading-snug">{feature}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* High-Impact CTA */}
      <section className="py-24 px-4 md:px-8 bg-gold text-black text-center relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <h2 className="text-4xl md:text-7xl font-display font-extrabold mb-8 tracking-tight">
            Ready to Dominate <br /><span className="italic underline decoration-black/20">The Market?</span>
          </h2>
          <p className="text-xl md:text-2xl mb-12 font-bold opacity-80 max-w-2xl mx-auto">
            Our specialized {data.title.replace(" Mastery", "").replace(" Management", "")} team is ready to scale your revenue.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/contact" className="inline-block px-14 py-6 bg-black text-white font-extrabold rounded-full text-2xl shadow-2xl hover:shadow-black/40 transition-all">
               Start Free Marketing Audit
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Decor */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-[100px] -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/20 blur-[100px] -ml-32 -mb-32" />
      </section>

      <Footer />
    </main>
  );
}
