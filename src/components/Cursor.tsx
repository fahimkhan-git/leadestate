"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

export default function Cursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isClicking, setIsClicking] = useState(false);
  
  // Precision dot
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  
  // Outer circle with significant lag (inertia)
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);

  // Spring settings for that "premium" laggy feel
  const dotSpring = { damping: 20, stiffness: 800, mass: 0.5 };
  const ringSpring = { damping: 15, stiffness: 50, mass: 0.2 };

  const dotXSpring = useSpring(dotX, dotSpring);
  const dotYSpring = useSpring(dotY, dotSpring);
  const ringXSpring = useSpring(ringX, ringSpring);
  const ringYSpring = useSpring(ringY, ringSpring);

  const moveCursor = useCallback((e: MouseEvent) => {
    dotX.set(e.clientX);
    dotY.set(e.clientY);
    ringX.set(e.clientX);
    ringY.set(e.clientY);
  }, [dotX, dotY, ringX, ringY]);

  const handleMouseDown = () => setIsClicking(true);
  const handleMouseUp = () => setIsClicking(false);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [role='button'], .magnetic");
      
      if (interactive) {
        setIsHovered(true);
        // Check for specific badges
        if (interactive.hasAttribute("data-cursor")) {
          setCursorText(interactive.getAttribute("data-cursor") || "");
        }
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [moveCursor]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {/* 
          V3 SPECIAL: The center dot with mix-blend-mode: difference 
          This will make the cursor white on dark backgrounds and black on light backgrounds.
      */}
      <motion.div
        className="w-3 h-3 bg-white rounded-full fixed top-0 left-0 mix-blend-difference"
        style={{
          x: dotXSpring,
          y: dotYSpring,
          translateX: "-50%",
          translateY: "-50%",
          scale: isClicking ? 0.5 : 1,
        }}
      />
      
      {/* 
          V3 SPECIAL: The outer ring with inertia. 
          It slowly follows the dot, catching up with a beautiful spring animation.
      */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-gold/40 flex items-center justify-center overflow-hidden"
        animate={{
          width: isHovered ? (cursorText ? 80 : 60) : 40,
          height: isHovered ? (cursorText ? 80 : 60) : 40,
          borderColor: isHovered ? "rgba(212, 175, 55, 0.8)" : "rgba(212, 175, 55, 0.3)",
          backgroundColor: isHovered ? "rgba(212, 175, 55, 0.05)" : "transparent",
        }}
        style={{
          x: ringXSpring,
          y: ringYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        transition={{
          duration: 0.4,
          ease: [0.16, 1, 0.3, 1]
        }}
      >
        <AnimatePresence>
          {cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 20 }}
              className="text-[10px] font-black uppercase tracking-tighter text-gold"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Trailing "Tail" or "Noise" could be added here for even more uniqueness */}
      <motion.div
        className="w-1.5 h-1.5 bg-gold/50 rounded-full fixed top-0 left-0"
        style={{
          x: ringXSpring,
          y: ringYSpring,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isHovered ? 0 : 0.4,
        }}
      />
    </div>
  );
}
