"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Sparkles, Rocket, Zap, Star } from "lucide-react";
import Link from "next/link";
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

const plans = [
  {
    name: "Starter Plan",
    icon: Zap,
    setup: "₹25,000",
    monthly: "₹15,000",
    features: [
      "1 Ad Platform (Google or Meta)",
      "Ad Copy Creation",
      "Basic Audience Targeting",
      "Weekly Performance Report",
      "Lead Tracking Setup",
    ],
    recommended: false,
  },
  {
    name: "Growth Plan",
    icon: Rocket,
    setup: "₹50,000",
    monthly: "₹25,000",
    features: [
      "Both Google & Meta Ads",
      "AI Creative Production",
      "Advanced Retargeting Funnel",
      "Landing Page Optimization",
      "24/7 Performance Dashboard",
      "Dedicated Ad Manager",
    ],
    recommended: true,
  },
  {
    name: "Premium Plan",
    icon: Sparkles,
    setup: "Custom",
    monthly: "Custom",
    features: [
      "Full Funnel Strategy",
      "Omnichannel Dominance",
      "UGC Video Production",
      "E-commerce (Amazon/Flipkart) Ads",
      "CRM Integration",
      "Scale Guarantee",
    ],
    recommended: false,
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      <section className="pt-48 pb-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mb-20"
          >
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-display font-bold mb-8">
              Simple, Transparent <br /><span className="text-gold-gradient">Pricing</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-white/50 max-w-2xl mx-auto">
              Choose a plan that fits your business stage. No hidden fees, just pure performance.
            </motion.p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
          >
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className={`relative p-8 rounded-[2.5rem] flex flex-col ${
                  plan.recommended
                    ? "bg-white/5 border-2 border-gold pb-12 -mt-4 mb-4"
                    : "glass-morphism border-white/10"
                }`}
              >
                {plan.recommended && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-black px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2"
                  >
                    <Star size={12} fill="black" /> Most Popular
                  </motion.div>
                )}
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 mx-auto ${plan.recommended ? "bg-gold text-black" : "bg-gold/10 text-gold"}`}>
                  <plan.icon size={28} />
                </div>
                
                <h3 className="text-3xl font-display font-bold mb-6">{plan.name}</h3>
                
                <div className="mb-10">
                  <div className="flex flex-col gap-1 items-center mb-4">
                    <span className="text-xs text-white/40 uppercase tracking-widest font-bold">Setup Fee</span>
                    <span className="text-4xl font-bold text-white">{plan.setup}</span>
                  </div>
                  <div className="flex flex-col gap-1 items-center">
                    <span className="text-xs text-white/40 uppercase tracking-widest font-bold">Monthly Strategy</span>
                    <span className="text-5xl font-black text-gold-gradient tracking-tight">{plan.monthly}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-12 text-left">
                  {plan.features.map((feature, idx) => (
                    <motion.li 
                      key={idx} 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * idx }}
                      className="flex gap-3 text-white/60 text-sm"
                    >
                      <Check size={18} className="text-gold shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`mt-auto w-full py-5 rounded-2xl font-bold text-xl text-center transition-all ${
                    plan.recommended
                      ? "bg-gold text-black hover:scale-105 shadow-[0_0_30px_rgba(212,175,55,0.4)]"
                      : "bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  Choose {plan.name.split(" ")[0]}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ brief Upgrade */}
      <section className="py-24 px-4 md:px-8 border-t border-white/5 bg-[#050505] relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-16"
          >
            Any <span className="text-gold">Questions</span>?
          </motion.h2>
          <div className="space-y-8 text-left">
            {[
              {
                q: "Is ad spend included in the management fee?",
                a: "No, ad spend is paid directly to Google or Meta. Our fee covers strategy, creative production, and daily human-led optimization."
              },
              {
                q: "When can I expect to see leads?",
                a: "Most real estate campaigns start generating high-quality leads within 48 to 72 hours of campaign activation."
              },
              {
                q: "Do you offer custom reporting?",
                a: "Yes, our Growth and Premium plans include real-time dashboards accessible 24/7 so you always know your exact CPL and ROI."
              }
            ].map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl glass-morphism border-white/5 hover:border-gold/20 transition-all"
              >
                <h4 className="text-xl font-bold mb-4 text-gold">{faq.q}</h4>
                <p className="text-white/60 leading-relaxed text-lg">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-gold/5 blur-[100px] -ml-32" />
      </section>

      <Footer />
    </main>
  );
}
