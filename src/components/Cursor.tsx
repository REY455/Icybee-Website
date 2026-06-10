"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  // Fast dot
  const dotX = useSpring(cursorX, { stiffness: 700, damping: 40, mass: 0.2 });
  const dotY = useSpring(cursorY, { stiffness: 700, damping: 40, mass: 0.2 });

  // Slow ring
  const ringX = useSpring(cursorX, { stiffness: 130, damping: 22, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 130, damping: 22, mass: 0.4 });

  const [variant, setVariant] = useState<"default" | "hover" | "click">("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const onDown  = () => setVariant("click");
    const onUp    = () => setVariant("default");
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const onHoverIn = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button, [data-cursor]")) {
        setVariant("hover");
      }
    };
    const onHoverOut = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button, [data-cursor]")) {
        setVariant("default");
      }
    };

    window.addEventListener("mousemove",  onMove);
    window.addEventListener("mousedown",  onDown);
    window.addEventListener("mouseup",    onUp);
    document.addEventListener("mouseover",  onHoverIn);
    document.addEventListener("mouseout",   onHoverOut);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove",  onMove);
      window.removeEventListener("mousedown",  onDown);
      window.removeEventListener("mouseup",    onUp);
      document.removeEventListener("mouseover",  onHoverIn);
      document.removeEventListener("mouseout",   onHoverOut);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  const dotSize  = variant === "click" ? 6 : variant === "hover" ? 0 : 8;
  const ringSize = variant === "click" ? 20 : variant === "hover" ? 52 : 30;
  const ringOpacity = variant === "hover" ? 0.7 : 0.45;

  return (
    <div className="hidden lg:block" aria-hidden>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-blush"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: dotSize, height: dotSize, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-blush"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: ringSize, height: ringSize, opacity: visible ? ringOpacity : 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
      />
    </div>
  );
}
