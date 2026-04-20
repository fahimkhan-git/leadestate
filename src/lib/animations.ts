import { Variants } from "framer-motion";

export const transition: any = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1], // Professional Agency Easing
};

export const revealVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 100,
    filter: "blur(10px)",
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      ...transition,
      staggerChildren: 0.15,
    }
  },
};

export const maskRevealVariants: Variants = {
  hidden: { 
    clipPath: "inset(100% 0% 0% 0%)",
    y: 50,
  },
  visible: { 
    clipPath: "inset(0% 0% 0% 0%)",
    y: 0,
    transition: {
      ...transition,
      duration: 1.8,
    }
  },
};

export const imageScaleVariants: Variants = {
  hidden: { scale: 1.2, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: {
      ...transition,
      duration: 2.4,
    }
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};
