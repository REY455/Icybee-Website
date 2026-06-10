"use client";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
  useInView,
} from "framer-motion";
import Icon from "./Icon";

/* ── Word-by-word masked reveal ── */
function MaskReveal({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 3 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{
              type: "spring", stiffness: 180, damping: 22,
              delay: delay + i * 0.07,
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}

/* ── Animated counter ── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toString()),
    });
    return controls.stop;
  }, [inView, to]);

  return <span ref={ref}>{display}{suffix}</span>;
}

const stats = [
  { value: 50, suffix: "+", label: "Projects Shipped" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 3,  suffix: "×", label: "Faster Delivery" },
  { value: 24, suffix: "/7", label: "Support" },
];

const chips = ["RAG Chatbots", "Next.js Apps", "AI Agents", "SaaS MVPs", "API Dev"];

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const orb1x = useSpring(useTransform(mx, [0, 1], [-30, 30]), { stiffness: 60, damping: 20 });
  const orb1y = useSpring(useTransform(my, [0, 1], [-20, 20]), { stiffness: 60, damping: 20 });
  const orb2x = useSpring(useTransform(mx, [0, 1], [20, -20]), { stiffness: 40, damping: 20 });
  const orb2y = useSpring(useTransform(my, [0, 1], [15, -15]), { stiffness: 40, damping: 20 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-5 sm:px-8 noise-overlay">

      {/* ── Dot grid ── */}
      <div
        className="absolute inset-0 pointer-events-none dot-grid text-silver/30 opacity-40"
        style={{ backgroundSize: "48px 48px" }}
      />

      {/* ── Decorative corner lines ── */}
      <svg className="absolute top-24 left-8 w-24 h-24 text-silver/20 pointer-events-none hidden lg:block" viewBox="0 0 96 96" fill="none">
        <path d="M0 96 L0 0 L96 0" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg className="absolute top-24 right-8 w-24 h-24 text-silver/20 pointer-events-none hidden lg:block" viewBox="0 0 96 96" fill="none">
        <path d="M96 96 L96 0 L0 0" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* ── Badge ── */}
        {/* <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.1 }}
          whileHover={{ y: -2, scale: 1.02 }}
          className="group inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full border border-silver bg-white/70 backdrop-blur-sm text-xs font-semibold text-olive mb-8 shadow-card hover:border-blush/40 transition-colors"
        >
          <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-blush/15 text-blush-dark">
            <Icon name="sparkle" className="w-3.5 h-3.5" />
            <motion.span
              className="absolute inset-0 rounded-full border border-blush/40"
              animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
          </span>
          AI-First Development Studio
          <span className="w-px h-3 bg-silver" />
          <span className="text-blush-dark">Est. 2024</span>
        </motion.div> */}

        {/* ── Headline with masked word reveal ── */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-bold leading-[1.04] tracking-tight text-taupe mb-6">
          <MaskReveal text="We Build" delay={0.2} />
          {" "}
          <span className="relative inline-block">
            <MaskReveal text="AI-Powered" className="gradient-blush italic" delay={0.35} />
            {/* Animated underline SVG */}
            <motion.svg
              className="absolute -bottom-1 left-0 w-full overflow-visible"
              height="10" viewBox="0 0 320 10" fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
            >
              <motion.path
                d="M2 7C60 3 130 1 200 4.5C245 7 280 7.5 318 5.5"
                stroke="#e0afa0" strokeWidth="2.5" strokeLinecap="round"
                fill="none"
              />
            </motion.svg>
          </span>
          <br />
          <MaskReveal text="Digital Products." delay={0.5} />
        </h1>

        {/* ── Sub ── */}
        <motion.p
          className="text-base sm:text-lg md:text-xl text-olive leading-relaxed max-w-2xl mx-auto mb-9"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          From RAG chatbots that know your business inside-out to full-stack
          web platforms — Icybee turns ambitious visions into intelligent
          products, faster than ever.
        </motion.p>

        {/* ── Chips ── */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-10"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.95 } },
          }}
        >
          {chips.map((chip) => (
            <motion.span
              key={chip}
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 8 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 250, damping: 20 } },
              }}
              whileHover={{ scale: 1.06, backgroundColor: "rgba(224,175,160,0.15)" }}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-parchment-dark border border-silver text-olive cursor-default"
            >
              {chip}
            </motion.span>
          ))}
        </motion.div>

        {/* ── CTA buttons ── */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <MagneticCTA href="#contact" primary>
            Start Your Project
            <Icon name="arrow-right" className="w-4 h-4" strokeWidth={2.25} />
          </MagneticCTA>
          <MagneticCTA href="#services">
            Explore Services
            <Icon name="arrow-down" className="w-4 h-4" strokeWidth={2.25} />
          </MagneticCTA>
        </motion.div>

        {/* ── Stats ── */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-serif text-3xl sm:text-4xl font-bold gradient-blush">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-xs font-medium text-olive mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Floating cards (desktop) ── */}
      <motion.div
        className="hidden lg:block absolute right-[4%] top-1/2 -translate-y-[55%] w-64"
        initial={{ opacity: 0, x: 60, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >

      </motion.div>

      {/* ── Scroll cue ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.span
          className="text-[10px] tracking-[3px] uppercase text-silver"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          Scroll
        </motion.span>
        <motion.div
          className="w-px bg-silver"
          animate={{ height: [24, 40, 24], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}

/* ── Magnetic CTA ── */
function MagneticCTA({
  children, href, primary = false,
}: { children: React.ReactNode; href: string; primary?: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 25 });
  const sy = useSpring(y, { stiffness: 300, damping: 25 });

  return (
    <motion.a
      href={href}
      style={{ x: sx, y: sy }}
      className={
        primary
          ? "btn-shimmer text-white font-semibold px-8 py-4 rounded-xl text-sm shadow-[0_8px_32px_rgba(224,175,160,0.3)] flex items-center justify-center gap-2 w-full sm:w-auto"
          : "bg-white border border-silver hover:border-olive text-taupe font-semibold px-8 py-4 rounded-xl text-sm flex items-center justify-center gap-2 w-full sm:w-auto shadow-card hover:shadow-soft transition-shadow"
      }
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.28);
        y.set((e.clientY - r.top - r.height / 2) * 0.28);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
}
