"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import Magnetic from "./advanced/Magnetic";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { 
    name: "Services", 
    href: "/services",
    dropdown: [
      { name: "Google Ads", href: "/services/google-ads" },
      { name: "Meta Ads", href: "/services/meta-ads" },
      { name: "Web Development", href: "/services/web-development" },
      { name: "AI Video & Creatives", href: "/services/ai-creatives" },
      { name: "E-commerce Ads", href: "/services/ecommerce-ads" },
    ]
  },
  { name: "Portfolio", href: "/case-studies" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-4",
        isScrolled ? "py-3" : "py-6"
      )}
    >
      <div
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500",
          isScrolled 
            ? "glass-morphism shadow-lg border-gold/20" 
            : "bg-transparent border-transparent"
        )}
      >
        {/* Logo */}
        <Magnetic strength={0.2}>
          <Link href="/" className="flex items-center gap-2 group" data-cursor="HOME">
            <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center font-bold text-black text-xl shadow-[0_0_15px_rgba(212,175,55,0.5)] group-hover:scale-110 transition-transform">
              LE
            </div>
            <span className="text-2xl font-display font-bold tracking-tighter text-white group-hover:text-gold transition-colors">
              LEAD<span className="text-gold">ESTATE</span>
            </span>
          </Link>
        </Magnetic>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              <Magnetic strength={0.15}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/80 hover:text-gold transition-colors flex items-center gap-1 py-2 px-3"
                  data-cursor={link.name.toUpperCase()}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-4 h-4" />}
                </Link>
              </Magnetic>
              
              {link.dropdown && (
                <div className="absolute top-full left-0 mt-2 w-56 glass-morphism rounded-xl overflow-hidden opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
                  <div className="p-2 flex flex-col gap-1">
                    {link.dropdown.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="px-4 py-2 text-sm text-white/70 hover:text-gold hover:bg-white/5 rounded-lg transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Magnetic strength={0.3}>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-gold-gradient text-black font-semibold text-sm hover:scale-105 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all active:scale-95 flex items-center gap-2"
              data-cursor="GO"
            >
              <Sparkles size={14} className="animate-pulse" /> Free Consultation
            </Link>
          </Magnetic>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 mt-2 glass-morphism rounded-3xl overflow-hidden md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col gap-2">
                  <Link
                    href={link.href}
                    className="text-lg font-semibold text-white hover:text-gold transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="pl-4 flex flex-col gap-2 border-l border-gold/20">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className="text-sm text-white/60 hover:text-gold"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                className="mt-4 w-full py-4 rounded-xl bg-gold-gradient text-black font-bold text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Free Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
