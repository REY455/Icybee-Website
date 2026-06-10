"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Icon, { type IconName } from "./Icon";

const steps: { num: string; title: string; desc: string; icon: IconName }[] = [
  { num: "01", title: "Discovery Call",   desc: "We understand your goals, stack, timeline, and target audience in a focused 30-minute session.",         icon: "message" },
  { num: "02", title: "Proposal & Plan",  desc: "Receive a detailed scope, clear timeline, and a fixed transparent quote — no surprise invoices ever.",   icon: "clipboard" },
  { num: "03", title: "Build & Iterate",  desc: "Agile sprints with weekly demos. You see real progress every step and can steer in real-time.",           icon: "settings" },
  { num: "04", title: "Launch & Support", desc: "We deploy, monitor, and support your product post-launch so you can stay focused on growth.",             icon: "rocket" },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-24 sm:py-32 px-5 sm:px-8 bg-taupe relative overflow-hidden"
    >
      {/* Parallax dot grid */}
      <motion.div
        className="absolute inset-0 pointer-events-none dot-grid text-parchment opacity-[0.035]"
        style={{ y: bgY, backgroundSize: "30px 30px" }}
      />

      {/* Large decorative glyph */}
      <Icon
        name="sparkle"
        strokeWidth={1}
        className="absolute right-6 top-8 w-56 h-56 text-parchment/[0.03] select-none pointer-events-none hidden xl:block"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* ── Header ── */}
        <div className="max-w-xl mb-16 sm:mb-20">
          <motion.span
            className="text-xs font-bold uppercase tracking-[3px] text-blush block mb-3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Our Process
          </motion.span>
          <div className="overflow-hidden">
            <motion.h2
              className="font-serif text-4xl sm:text-5xl font-bold text-parchment mt-1 mb-4 leading-tight tracking-tight"
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 150, damping: 20, delay: 0.08 }}
            >
              From idea to launch
              <br />
              <span className="italic text-silver">in 4 simple steps</span>
            </motion.h2>
          </div>
          <motion.p
            className="text-silver/80 leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Simple, transparent, and collaborative — you always know exactly where your product stands.
          </motion.p>
        </div>

        {/* ── Step cards ── */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ type: "spring", stiffness: 160, damping: 22, delay: i * 0.12 }}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              >
                <div className="bg-parchment/[0.06] hover:bg-parchment/10 border border-parchment/10 hover:border-blush/25 rounded-2xl p-6 h-full transition-colors duration-300 group relative overflow-hidden">
                  {/* Corner glow on hover */}
                  <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-blush/0 group-hover:bg-blush/10 transition-colors duration-500 pointer-events-none" />

                  {/* Number */}
                  <motion.div
                    className="font-serif text-5xl font-black gradient-blush leading-none mb-4"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.3 + i * 0.1 }}
                  >
                    {step.num}
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    className="w-11 h-11 rounded-xl bg-blush/15 flex items-center justify-center text-blush mb-4"
                    whileHover={{ rotate: 10, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon name={step.icon} className="w-5 h-5" />
                  </motion.div>

                  <h3 className="font-semibold text-parchment text-base mb-2">{step.title}</h3>
                  <p className="text-silver/70 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <p className="text-silver/60 text-sm mb-5">Ready to kick things off?</p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 btn-shimmer text-white font-semibold px-8 py-3.5 rounded-xl text-sm group shadow-[0_8px_30px_rgba(224,175,160,0.25)]"
            whileHover={{ scale: 1.04, boxShadow: "0 12px 40px rgba(224,175,160,0.35)" }}
            whileTap={{ scale: 0.97 }}
          >
            Book a Free Discovery Call
            <motion.span
              className="inline-block"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon name="arrow-right" className="w-4 h-4" strokeWidth={2.25} />
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
