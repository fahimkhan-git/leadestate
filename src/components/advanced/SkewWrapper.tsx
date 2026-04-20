"use client";

import React, { useRef } from "react";
import { motion, useScroll, useVelocity, useTransform, useSpring } from "framer-motion";

export default function SkewWrapper({ children }: { children: React.ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  // Pro configuration: High stiffness but very high damping for 
  // that 'heavy' momentum feel without oscillation.
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 100,
    stiffness: 500,
    mass: 0.5
  });

  // Map velocity (px/s) to skew (degrees)
  // We keep it extremely subtle (max 1.2 degrees) to feel like a pro design 
  // rather than a distraction.
  const skewVelocity = useTransform(smoothVelocity, [-1200, 1200], [-1.2, 1.2]);

  return (
    <motion.div
      ref={contentRef}
      style={{ skewY: skewVelocity }}
      className="origin-center will-change-transform pb-20" // Extra padding to ensure no clipping
    >
      {children}
    </motion.div>
  );
}
