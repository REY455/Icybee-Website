"use client";
import { useScroll, useSpring, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.5 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[200] origin-left"
      style={{
        scaleX,
        background: "#c89080",
      }}
    />
  );
}
