"use client";

import React, { use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, Variants } from "framer-motion";
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

const blogPosts: Record<string, any> = {
  "real-estate-leads-strategy": {
    title: "How to Generate 100+ High-Quality Real Estate Leads in 30 Days",
    date: "Oct 12, 2023",
    author: "Fahim",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200",
    content: "Full detailed strategy on Google Ads...",
  },
  "landing-page-roi": {
    title: "The ROI of Premium Landing Pages for Property Marketing",
    date: "Oct 15, 2023",
    author: "Fahim",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    content: "Detailed technical breakdown of conversion optimization...",
  },
  "meta-vs-google-for-real-estate": {
    title: "Meta Ads vs Google Ads: Which is Best for Builders?",
    date: "Oct 20, 2023",
    author: "Fahim",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1200",
    content: "Platform comparison data...",
  },
};

const fadeInUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "circOut" } },
};

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug: slug,
  }));
}

export default function BlogPostDetail({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const post = blogPosts[resolvedParams.slug];

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      <article className="pt-48 pb-24 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="mb-12"
          >
            <motion.div variants={fadeInUp}>
              <Link href="/blog" className="inline-flex items-center gap-2 text-gold font-bold mb-8 hover:gap-4 transition-all">
                <ArrowLeft size={20} /> Back to Insights
              </Link>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
              {post.title}
            </motion.h1>
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-between gap-6 border-y border-white/10 py-6">
               <div className="flex items-center gap-6 text-white/50 text-sm">
                  <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
                  <span className="flex items-center gap-2"><User size={16} /> By {post.author}</span>
               </div>
               <div className="flex items-center gap-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/40">Share:</span>
                  <button className="text-white/40 hover:text-gold transition-colors"><Facebook size={18} /></button>
                  <button className="text-white/40 hover:text-gold transition-colors"><Twitter size={18} /></button>
                  <button className="text-white/40 hover:text-gold transition-colors"><Linkedin size={18} /></button>
               </div>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="aspect-video rounded-[3rem] overflow-hidden mb-16 border border-white/10"
          >
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="prose prose-invert prose-gold max-w-none"
          >
            <div className="space-y-8 text-white/70 text-lg leading-relaxed font-medium">
               <p className="text-2xl text-white font-bold mb-10 leading-snug">
                 In today's competitive real estate landscape, having a standard website is the equivalent of having a static billboard in a ghost town. To truly dominate, builders and brokers need an active growth ecosystem.
               </p>
               <h2 className="text-3xl font-display font-bold text-white pt-8 mb-6">1. The High-Intent Trap</h2>
               <p>
                 Many agencies boast about "Leads," but what they don't tell you is the cost of follow-up. A ₹20 lead that never picks up the phone is infinitely more expensive than a ₹500 lead ready for a site visit. 
               </p>
               <div className="bg-white/5 p-10 rounded-[2.5rem] border border-gold/20 my-12 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-3xl" />
                  <h4 className="text-xl font-bold text-gold mb-4 flex items-center gap-2">
                    <Share2 size={20} /> Pro Tip from Lead Estate
                  </h4>
                  <p className="italic text-white/90 font-bold tracking-tight leading-relaxed">
                    "Always run Search campaigns for high-intent keywords, but use Meta for branding and retargeting. This 'Surround-Sound' effect ensures your brand is the only one the buyer remembers."
                  </p>
               </div>
               <h2 className="text-3xl font-display font-bold text-white pt-8 mb-6">2. Data Optimization</h2>
               <p>
                 We leverage advanced AI models to analyze every single click. If a specific creative isn't moving the needle within the first 48 hours, it's cut. This aggressive optimization is what separates us from "Traditional agencies."
               </p>
            </div>
          </motion.div>

          {/* Related CTA Upgrade */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 p-12 rounded-[3.5rem] glass-morphism border-gold/30 text-center relative overflow-hidden"
          >
             <div className="relative z-10">
                <h3 className="text-3xl font-display font-bold mb-6">Ready to apply these strategies?</h3>
                <p className="text-white/50 text-xl mb-10 font-medium">Book a free strategy session with Fahim and the team today.</p>
                <Link href="/contact" className="inline-block px-12 py-5 bg-gold-gradient text-black font-extrabold rounded-full text-xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(212,175,55,0.4)]">
                   Get Your Growth Audit
                </Link>
             </div>
             <div className="absolute inset-0 bg-gold/5 blur-[80px]" />
          </motion.div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
