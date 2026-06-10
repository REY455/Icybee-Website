"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/img/logo.png";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

const links = [
  { label: "Services",     href: "#services" },
  { label: "Process",      href: "#process" },
  { label: "Features",     href: "#features" },
  { label: "Pricing",      href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg  = useTransform(scrollY, [0, 60], ["rgba(244,243,238,0)", "rgba(244,243,238,0.92)"]);
  const shadow = useTransform(scrollY, [0, 60], ["0 0 0 0 rgba(70,63,58,0)", "0 2px 24px 0 rgba(70,63,58,0.07)"]);
  const blur   = useTransform(scrollY, [0, 60], [0, 20]);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 border-b border-transparent"
      style={{ backgroundColor: navBg, boxShadow: shadow }}
    >
      {/* Backdrop blur via inline style because Tailwind can't interpolate */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ backdropFilter: useTransform(blur, (v) => `blur(${v}px)`) }}
      />

      <nav className="relative max-w-7xl mx-auto px-5 sm:px-8 h-[88px] flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
<Link
  href="/"
  className="font-serif font-bold text-taupe flex items-center gap-1 select-none"
>
  <motion.span
    className="w-24 h-24 rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0"
    whileHover={{ scale: 1.12, rotate: 6 }}
    transition={{ type: "spring", stiffness: 400, damping: 15 }}
  >
    <Image
      src={logo}
      width={96}
      height={96}
      alt="Icybee logo"
      className="object-contain"
    />
  </motion.span>

<span className="text-2xl font-bold -ml-5">
  ICYBEE
</span>
</Link>
        </motion.div>

        {/* Desktop links */}
        <motion.ul
          className="hidden lg:flex items-center gap-7"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {links.map((l, i) => (
            <motion.li
              key={l.label}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={l.href} className="text-sm font-medium text-olive hover:text-taupe transition-colors relative group">
                {l.label}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-px bg-blush"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.25 }}
                />
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        {/* Desktop CTA */}
        <motion.div
          className="hidden lg:flex items-center gap-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link href="#contact" className="text-sm font-medium text-olive hover:text-taupe px-4 py-2 rounded-lg hover:bg-parchment-dark transition-all">
            Sign In
          </Link>
          <MagneticButton href="#contact" className="text-sm font-semibold text-parchment bg-taupe hover:bg-taupe-light px-5 py-2.5 rounded-xl shadow-soft transition-colors duration-200 flex items-center gap-1.5 group">
            Get Started
            <motion.span className="inline-block group-hover:translate-x-0.5 transition-transform">→</motion.span>
          </MagneticButton>
        </motion.div>

        {/* Hamburger */}
        <motion.button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 -mr-1 rounded-lg"
          aria-label="Toggle menu"
          whileTap={{ scale: 0.9 }}
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <motion.span
              className="block w-full h-0.5 bg-taupe rounded-full origin-center"
              animate={menuOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
            <motion.span
              className="block w-full h-0.5 bg-taupe rounded-full"
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block w-full h-0.5 bg-taupe rounded-full origin-center"
              animate={menuOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
          </div>
        </motion.button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="lg:hidden bg-parchment/96 backdrop-blur-xl border-t border-silver/30 px-6 py-3 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex justify-between items-center py-3 text-sm font-medium text-olive hover:text-taupe border-b border-silver/20 last:border-0 transition-colors"
                >
                  {l.label}<span className="text-silver">›</span>
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.05 + 0.05 }}
              className="pt-3 pb-1"
            >
              <Link
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center text-sm font-semibold text-parchment bg-taupe hover:bg-taupe-light px-5 py-3 rounded-xl transition-all"
              >
                Get Started →
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ── Magnetic button ── */
function MagneticButton({
  children, href, className,
}: { children: React.ReactNode; href: string; className: string }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 200, damping: 20 });
  const y = useSpring(rawY, { stiffness: 200, damping: 20 });

  return (
    <motion.a
      href={href}
      className={className}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        rawX.set((e.clientX - r.left - r.width / 2) * 0.25);
        rawY.set((e.clientY - r.top - r.height / 2) * 0.25);
      }}
      onMouseLeave={() => { rawX.set(0); rawY.set(0); }}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
}
