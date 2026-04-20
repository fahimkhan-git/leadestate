"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, Variants } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, PhoneCall } from "lucide-react";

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

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      <section className="pt-48 pb-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"
          >
            {/* Contact Info */}
            <div className="flex flex-col justify-center">
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-display font-bold mb-8 leading-tight">
                Let's Build <br /><span className="text-gold-gradient">Your Empire</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl text-white/50 mb-12 max-w-lg leading-relaxed font-medium">
                Ready to dominate your market? Fill out the form below or reach out directly to schedule your free strategy call.
              </motion.p>

              <motion.div variants={staggerContainer} className="space-y-8">
                {[
                  { icon: Mail, label: "Email Us", value: "growth@leadestate.in", sub: "Response within 2 hours" },
                  { icon: Phone, label: "Call Us", value: "+91 98765 43210", sub: "Mon-Sat, 10am-7pm" },
                  { icon: MapPin, label: "Visit Us", value: "Premium Office Suite, Mumbai, MH", sub: "By appointment only" },
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest text-white/40 mb-1">{item.label}</p>
                      <p className="text-2xl font-bold text-white group-hover:text-gold transition-colors">{item.value}</p>
                      <p className="text-sm text-white/40 font-medium">{item.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                variants={fadeInUp}
                className="mt-16 flex gap-4"
              >
                 <a href="https://wa.me/919876543210" className="flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl bg-[#25D366] text-white font-black text-lg hover:scale-105 transition-all shadow-xl">
                   <MessageSquare size={24} /> WhatsApp
                 </a>
                 <a href="tel:+919876543210" className="flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl bg-gold text-black font-black text-lg hover:scale-105 transition-all shadow-xl">
                    <PhoneCall size={24} /> Instant Call
                 </a>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div 
               variants={fadeInUp}
               className="relative lg:mt-12"
            >
               <div className="absolute -inset-4 bg-gold/10 blur-[80px] rounded-full pointer-events-none" />
               <div className="relative glass-morphism p-8 md:p-14 rounded-[3.5rem] border border-gold/20 shadow-2xl">
                  <h3 className="text-3xl font-display font-bold mb-10 text-center">Inquiry Form</h3>
                  <form className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label className="text-xs font-black uppercase tracking-widest text-white/40 ml-4">Full Name</label>
                           <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors font-bold" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-xs font-black uppercase tracking-widest text-white/40 ml-4">Business Phone</label>
                           <input type="tel" placeholder="+91 00000 00000" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors font-bold" />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-white/40 ml-4">Business Email</label>
                        <input type="email" placeholder="john@company.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors font-bold" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-white/40 ml-4">Industry / Business Type</label>
                        <select className="w-full bg-[#111] border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors font-bold appearance-none">
                           <option>Real Estate Builder</option>
                           <option>Real Estate Broker</option>
                           <option>E-commerce Brand</option>
                           <option>Local Business</option>
                           <option>Other</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-white/40 ml-4">Estimated Monthly Budget</label>
                        <select className="w-full bg-[#111] border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors font-bold appearance-none">
                           <option>₹50,000 - ₹1,00,000</option>
                           <option>₹1,00,000 - ₹5,00,000</option>
                           <option>₹5,00,000+</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-white/40 ml-4">How can we help?</label>
                        <textarea rows={4} placeholder="Tell us about your goals..." className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors font-bold resize-none"></textarea>
                     </div>
                     <button className="w-full py-5 bg-gold-gradient text-black font-black text-xl rounded-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                        Send Inquiry <Send size={20} />
                     </button>
                  </form>
               </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Map brief upgrade */}
      <section className="py-24 px-4 md:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-[21/9] w-full glass-morphism rounded-[3rem] border border-white/5 flex items-center justify-center overflow-hidden"
          >
            <div className="text-white/20 font-black tracking-[0.4em] uppercase text-center px-12 leading-loose">
              [ HIGH-RESOLUTION INTERACTIVE MAP <br /> COMING SOON ]
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
