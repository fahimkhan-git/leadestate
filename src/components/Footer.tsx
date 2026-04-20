import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Services: [
    { name: "Google Ads", href: "/services/google-ads" },
    { name: "Meta Ads", href: "/services/meta-ads" },
    { name: "Web Development", href: "/services/web-development" },
    { name: "AI Creatives", href: "/services/ai-creatives" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Pricing", href: "/pricing" },
    { name: "Blog", href: "/blog" },
  ],
  Specialization: [
    { name: "Real Estate Leads", href: "/lp/real-estate-leads" },
    { name: "Builder Solutions", href: "/services/real-estate" },
    { name: "Broker Funnels", href: "/services/broker-funnels" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 px-4 md:px-8 border-t border-gold/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-gold rounded flex items-center justify-center font-bold text-black text-lg">
                LE
              </div>
              <span className="text-xl font-display font-bold tracking-tighter text-white">
                LEAD<span className="text-gold">ESTATE</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Scaling real estate brands with data-driven digital marketing and performance-focused creative solutions.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="flex flex-col gap-6">
              <h4 className="text-white font-semibold text-lg">{title}</h4>
              <nav className="flex flex-col gap-3">
                {links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-white/50 hover:text-gold text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Lead Estate Digital Marketing. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="/privacy" className="text-white/40 hover:text-white text-xs transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-white/40 hover:text-white text-xs transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
