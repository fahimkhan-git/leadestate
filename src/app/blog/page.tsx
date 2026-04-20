"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, Variants } from "framer-motion";
import { Calendar, User, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

const blogPosts = [
  {
    title: "How to Generate 100+ High-Quality Real Estate Leads in 30 Days",
    excerpt: "Discover the exact Google Ads strategy we use to help luxury builders dominate their local market.",
    date: "Oct 12, 2023",
    author: "Fahim",
    slug: "real-estate-leads-strategy",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "The ROI of Premium Landing Pages for Property Marketing",
    excerpt: "Why a standard website isn't enough anymore. Learn how specialized microsites increase conversion by 300%.",
    date: "Oct 15, 2023",
    author: "Fahim",
    slug: "landing-page-roi",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Meta Ads vs Google Ads: Which is Best for Builders?",
    excerpt: "A deep dive comparison into lead quality, cost per lead, and overall conversion for the Indian real estate market.",
    date: "Oct 20, 2023",
    author: "Fahim",
    slug: "meta-vs-google-for-real-estate",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
  },
];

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

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      <section className="pt-48 pb-24 px-4 md:px-8 overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-24"
          >
             <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-morphism text-gold text-xs font-bold tracking-widest uppercase mb-8">
               <Sparkles size={14} /> Knowledge & Insights
             </motion.span>
             <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-display font-bold mb-8">
               The <span className="text-gold-gradient">Expert</span> Playbook
             </motion.h1>
             <motion.p variants={fadeInUp} className="text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
               Data-driven strategies, marketing trends, and performance audits designed to help you dominate the real estate market.
             </motion.p>
          </motion.div>

          {/* Featured Post */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-24 group relative"
          >
             <div className="absolute -inset-1 bg-gold/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
             <Link href={`/blog/${blogPosts[0].slug}`}>
                <div className="relative glass-morphism rounded-[3rem] overflow-hidden border-white/10 flex flex-col lg:flex-row h-full lg:h-[500px] premium-card-hover">
                   <div className="lg:w-1/2 h-80 lg:h-full overflow-hidden">
                      <img src={blogPosts[0].image} alt="Featured" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                   </div>
                   <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
                      <div className="flex items-center gap-4 text-gold text-xs font-bold tracking-widest uppercase mb-6">
                        <span className="px-2 py-1 bg-gold/10 rounded">Featured</span>
                        <span>{blogPosts[0].date}</span>
                      </div>
                      <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 group-hover:text-gold transition-colors">{blogPosts[0].title}</h2>
                      <p className="text-white/60 text-lg mb-10 leading-relaxed">{blogPosts[0].excerpt}</p>
                      <div className="flex items-center gap-2 font-bold text-white group-hover:gap-4 transition-all">
                        Read Analysis <ArrowRight size={20} />
                      </div>
                   </div>
                </div>
             </Link>
          </motion.div>

          {/* Post Grid */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24"
          >
            {blogPosts.slice(1).map((post, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="group flex flex-col"
              >
                <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
                  <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-6 relative border border-white/5">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex items-center gap-4 text-white/40 text-xs mb-4">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors">{post.title}</h3>
                  <p className="text-white/50 mb-8 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto flex items-center gap-2 text-gold font-bold text-sm tracking-tight group-hover:gap-3 transition-all">
                    Read Article <ArrowRight size={16} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Newsletter brief upgrade */}
        <div className="max-w-4xl mx-auto py-24 border-t border-white/5">
           <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-morphism p-12 rounded-[2.5rem] border-gold/10 text-center"
           >
              <h3 className="text-3xl font-display font-bold mb-6">Get Exclusive Marketing Audits</h3>
              <p className="text-white/50 text-lg mb-10">We share our best strategies only with our inner circle. No spam, just pure growth data.</p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                 <input type="email" placeholder="Enter your business email" className="flex-1 bg-white/5 border border-white/10 rounded-full px-8 py-4 text-white focus:outline-none focus:border-gold transition-colors" />
                 <button className="bg-gold-gradient text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition-all">Subscribe</button>
              </div>
           </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
