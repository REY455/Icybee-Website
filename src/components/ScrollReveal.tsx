"use client";
import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale" | "fade";
}

const dirMap = {
  up:    { y: 36 },
  left:  { x: -36 },
  right: { x: 36 },
  scale: { scale: 0.9 },
  fade:  {},
};

export default function ScrollReveal({ children, className = "", delay = 0, direction = "up" }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...dirMap[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 160, damping: 22, delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}
