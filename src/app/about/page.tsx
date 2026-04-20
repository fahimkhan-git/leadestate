"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Users, Zap, Globe } from "lucide-react";
import { motion, Variants } from "framer-motion";

const fadeInUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "circOut" } },
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-48 pb-24 px-4 md:px-8 bg-gradient-to-b from-[#0A0A0A] to-black">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-7xl mx-auto text-center"
        >
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-display font-bold mb-8">
            The Performance <br /><span className="text-gold-gradient">Growth Partner</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            We are a performance-driven digital marketing agency focused on delivering measurable growth for businesses using data, creativity, and cutting-edge AI tools.
          </motion.p>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-4 md:px-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-morphism p-12 rounded-[2rem] border-gold/10"
          >
            <h2 className="text-3xl font-bold mb-6 text-gold">Our Mission</h2>
            <p className="text-white/70 text-lg leading-relaxed">
              To empower businesses, especially in the real estate sector, to grow exponentially through strategic data-driven marketing, high-converting creative assets, and performance optimization.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-morphism p-12 rounded-[2rem] border-gold/10"
          >
            <h2 className="text-3xl font-bold mb-6 text-gold">Our Vision</h2>
            <p className="text-white/70 text-lg leading-relaxed">
              To become the leading digital growth partner for brands across India, setting the standard for ROI and innovation in the digital marketing industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-16 text-center"
          >
            Our Core Expertise
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { title: "Google Ads Certified", icon: ShieldCheck, desc: "Mastery in Search, Display, and Video networking." },
              { title: "Meta Ads Specialists", icon: Users, desc: "Experts in high-converting audience targeting." },
              { title: "Conversion Rate Optimization", icon: Zap, desc: "Maximizing every click into a potential lead." },
              { title: "AI Content & Automation", icon: Globe, desc: "Leveraging future tech for tomorrow's growth." },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="flex flex-col items-center text-center p-8 rounded-3xl bg-white/5 hover:bg-gold/5 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/50">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-8 bg-gold text-black">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-display font-bold mb-8"
          >
            Ready to grow your brand?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl mb-12 font-medium opacity-80"
          >
            Join the elite brands that have scaled their revenue with Lead Estate.
          </motion.p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href="/contact" className="inline-block px-12 py-5 bg-black text-white font-bold rounded-full text-xl shadow-2xl">
              Get Started Now
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
