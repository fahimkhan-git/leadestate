"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoTicker from "@/components/LogoTicker";
import Results from "@/components/Results";
import ServicesOverview from "@/components/ServicesOverview";
import Footer from "@/components/Footer";
import { CheckCircle2, TrendingUp, Cpu, Award } from "lucide-react";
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

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <LogoTicker />
      <Results />
      <ServicesOverview />

      {/* Why Choose Us Section */}
      <section className="py-24 bg-[#0A0A0A] px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold mb-8">
                Why Choose <br />
                <span className="text-gold-gradient">Lead Estate</span>?
              </motion.h2>
              <div className="space-y-8">
                {[
                  {
                    title: "ROI-Focused Approach",
                    desc: "Every ₹1 spent is tracked and optimized to ensure the highest possible return on your investment.",
                    icon: TrendingUp,
                  },
                  {
                    title: "Creative + Technical Expertise",
                    desc: "We blend high-end design with advanced data analytics to create winning campaigns.",
                    icon: Cpu,
                  },
                  {
                    title: "Industry-Specific Strategies",
                    desc: "Specialized focus on Real Estate, Local Businesses, and E-commerce brands.",
                    icon: Award,
                  },
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex gap-6">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-white/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-gold/20 rounded-[2rem] blur-2xl group-hover:bg-gold/30 transition-all duration-500" />
              <div className="relative glass-morphism rounded-[2rem] overflow-hidden border-gold/20 p-8 md:p-12">
                <h3 className="text-3xl font-display font-bold mb-8 border-b border-gold/20 pb-6">
                  Our Specialization
                </h3>
                <ul className="space-y-6">
                  {[
                    "Google Ads Certified Professionals",
                    "Meta Ads Marketing Partners",
                    "Real Estate Lead Gen Specialists",
                    "AI-Powered Creative Studio",
                    "Conversion Rate Optimization (CRO)",
                  ].map((text, i) => (
                    <motion.li 
                      key={i} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 text-white/80"
                    >
                      <CheckCircle2 className="text-gold" size={24} />
                      <span className="text-lg font-medium">{text}</span>
                    </motion.li>
                  ))}
                </ul>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-12 p-6 bg-gold rounded-2xl flex items-center justify-between"
                >
                  <div>
                    <p className="text-black/60 text-sm font-bold uppercase tracking-wider">Ready to Scale?</p>
                    <p className="text-black text-2xl font-black italic">Book Your Audit</p>
                  </div>
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-gold">
                    <TrendingUp size={24} />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black px-4 md:px-8 overflow-hidden relative">
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-8"
          >
            Want <span className="text-gold italic">Predictable Leads</span> <br /> Every Single Month?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-white/60 mb-12 max-w-2xl mx-auto"
          >
            Stop guessing and start growing. Our data-backed systems are ready to deploy for your real estate business.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: "spring" }}
          >
            <a
              href="/contact"
              className="inline-block px-12 py-5 rounded-full bg-gold-gradient text-black font-bold text-xl hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all"
            >
              👉 Book Free Consultation
            </a>
          </motion.div>
        </div>
        
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 blur-[150px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/10 blur-[150px] -ml-48 -mb-48" />
      </section>

      <Footer />
    </main>
  );
}
