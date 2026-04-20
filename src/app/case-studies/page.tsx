"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { TrendingUp, Target, BarChart3, ArrowRight } from "lucide-react";

const categories = ["All", "Real Estate", "E-commerce", "Local Business"];

const caseStudies = [
  {
    id: 1,
    title: "Luxury Waterfront Penthouse",
    client: "Prestige Builders",
    category: "Real Estate",
    budget: "₹5,00,000",
    results: {
      leads: "1,200+",
      roi: "3.5X",
      cpl: "Reduced by 40%",
    },
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Scale to ₹1Cr MRR",
    client: "Moda Fashion",
    category: "E-commerce",
    budget: "₹12,00,000",
    results: {
      leads: "8,500 Sales",
      roi: "5.2X",
      cpl: "ROAS 5.2",
    },
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Hyperlocal Dental Clinic",
    client: "Smile Bright",
    category: "Local Business",
    budget: "₹45,000",
    results: {
      leads: "150 Appointments",
      roi: "7X",
      cpl: "₹300 Per Appt",
    },
    image: "https://images.unsplash.com/photo-1629909608135-ca29a002ce9d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Urban Apartments Launch",
    client: "Modern Living",
    category: "Real Estate",
    budget: "₹8,00,000",
    results: {
      leads: "2,400+",
      roi: "4X",
      cpl: "Cost per Visit ₹1200",
    },
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
  },
];

const fadeInUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "circOut" } },
};

export default function CaseStudiesPage() {
  const [filter, setFilter] = useState("All");

  const filteredStudies = filter === "All" 
    ? caseStudies 
    : caseStudies.filter(s => s.category === filter);

  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      <section className="pt-48 pb-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20"
          >
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-tight">
                Proven <br /><span className="text-gold-gradient">Results</span>
              </h1>
              <p className="text-xl text-white/50 leading-relaxed font-medium">
                Take a look at how we've helped brands scale through data-backed marketing and specialized funnels.
              </p>
            </div>

            {/* Filter */}
            <div className="flex bg-white/5 p-2 rounded-2xl border border-white/10 overflow-x-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-8 py-3 rounded-xl text-sm font-black whitespace-nowrap transition-all duration-300 ${
                    filter === cat ? "bg-gold text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]" : "text-white/60 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          >
            <AnimatePresence mode="popLayout">
              {filteredStudies.map((study, i) => (
                <motion.div
                  key={study.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6, ease: "circOut" }}
                  className="group relative glass-morphism rounded-[3rem] overflow-hidden border-white/10 premium-card-hover"
                >
                  {/* Image Container */}
                  <div className="aspect-video relative overflow-hidden">
                    <motion.img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-8 right-8">
                      <motion.span 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="px-3 py-1 bg-gold text-black text-[10px] font-black uppercase tracking-widest rounded-full"
                      >
                        {study.category}
                      </motion.span>
                      <h3 className="text-3xl lg:text-4xl font-display font-bold text-white mt-4">{study.title}</h3>
                      <p className="text-white/60 font-bold text-lg">{study.client}</p>
                    </div>
                  </div>

                  {/* Results Dashboard Style */}
                  <div className="p-10 lg:p-12">
                    <div className="grid grid-cols-3 gap-4 mb-10">
                      {[
                        { icon: Target, label: "Results", value: study.results.leads },
                        { icon: TrendingUp, label: "ROI", value: study.results.roi },
                        { icon: BarChart3, label: "Budget", value: study.budget },
                      ].map((stat, idx) => (
                        <div key={idx} className="bg-white/5 p-5 rounded-[1.5rem] border border-white/5 hover:border-gold/20 transition-colors">
                          <div className="text-gold mb-2"><stat.icon size={20} /></div>
                          <p className="text-[10px] uppercase tracking-widest text-white/40 font-black mb-1">{stat.label}</p>
                          <p className="text-xl font-black text-white truncate">{stat.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-sm text-gold italic font-bold tracking-tight"
                      >
                        "{study.results.cpl}"
                      </motion.p>
                      <button className="text-white font-black flex items-center gap-3 group/btn hover:text-gold transition-colors">
                        View Detail
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover/btn:bg-gold group-hover/btn:text-black transition-all duration-300">
                          <ArrowRight size={20} />
                        </div>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Proof Section Upgrade */}
      <section className="py-24 px-4 md:px-8 bg-[#050505] relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="flex-1"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
              Real Dashboards. <br /><span className="text-gold-gradient">Real Impact.</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-white/50 text-xl mb-10 leading-relaxed font-medium">
              We don't hide behind vanity metrics. We show you the actual dashboard performance of our clients (with privacy maintained).
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Verified Google Partner",
                "Meta Ads Partner Agency",
                "Human-Led Strategy",
                "Live Dashboard Access"
              ].map((t, i) => (
                <motion.div 
                  key={i} 
                  variants={fadeInUp}
                  className="flex items-center gap-4 text-white/80 font-bold glass-morphism p-4 rounded-2xl border-white/5"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0 italic font-black">
                    ✓
                  </div>
                  {t}
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex-1 relative group w-full"
          >
            <div className="absolute -inset-8 bg-gold/10 blur-[100px] group-hover:bg-gold/20 transition-all duration-1000" />
            <div className="relative glass-morphism p-6 rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden">
              <div className="w-full aspect-[4/3] bg-black/60 rounded-[2rem] flex items-center justify-center text-white/10 font-black uppercase tracking-[0.3em] text-center px-12 text-sm leading-loose">
                 [ HIGH-RESOLUTION DASHBOARD <br /> SNAPSHOT SHOWING <br /> 1200+ CONVERSIONS ]
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
