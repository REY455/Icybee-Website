"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Icon, { type IconName } from "./Icon";

const features: { icon: IconName; title: string; desc: string; bg: string }[] = [
  { icon: "bolt",        title: "Lightning-Fast Delivery",       desc: "Ship your MVP in 2–4 weeks with our battle-tested, AI-assisted development workflow.",                       bg: "bg-blush/15" },
  { icon: "lock",        title: "Enterprise-Grade Security",      desc: "Data encrypted in transit and at rest. SOC2-ready architecture and role-based access control built-in.",  bg: "bg-silver/20" },
  { icon: "trending-up", title: "Built to Scale",                 desc: "From 10 to 10 million users, our cloud-native stack handles any load without breaking a sweat.",            bg: "bg-parchment-dark" },
  { icon: "refresh",     title: "Seamless Integrations",          desc: "Connect to 100+ tools — Slack, HubSpot, Notion, Stripe, and your entire existing tech ecosystem.",        bg: "bg-blush/10" },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  const chatY  = useSpring(useTransform(scrollYProgress, [0, 1], [-30, 30]),  { stiffness: 80, damping: 20 });
  const titleY = useSpring(useTransform(scrollYProgress, [0, 1], [-10, 10]),  { stiffness: 80, damping: 20 });

  return (
    <section ref={sectionRef} id="features" className="py-24 sm:py-32 px-5 sm:px-8 bg-parchment overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* ── Left — text content ── */}
          <div>
            <motion.span
              className="text-xs font-bold uppercase tracking-[3px] text-blush block mb-3"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Why Icybee
            </motion.span>

            <motion.div style={{ y: titleY }} className="overflow-hidden mb-4">
              <motion.h2
                className="font-serif text-4xl sm:text-5xl font-bold text-taupe leading-tight tracking-tight"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 150, damping: 20, delay: 0.08 }}
              >
                AI-native from
                <br />
                <span className="italic text-olive">day one</span>
              </motion.h2>
            </motion.div>

            <motion.p
              className="text-olive leading-relaxed mb-8 text-base sm:text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              We don&apos;t bolt AI on as an afterthought. Every product we build is designed
              with intelligence at its core — making it smarter, faster, and more competitive.
            </motion.p>

            <div className="space-y-3">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ type: "spring", stiffness: 160, damping: 22, delay: 0.1 + i * 0.09 }}
                  whileHover={{ x: 4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                  className="flex gap-4 p-4 rounded-xl border border-silver/40 bg-white hover:border-blush/40 hover:shadow-soft group cursor-default transition-shadow duration-300"
                >
                  <motion.div
                    className={`w-10 h-10 ${f.bg} rounded-lg flex items-center justify-center text-blush-dark flex-shrink-0`}
                    whileHover={{ scale: 1.1, rotate: 8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon name={f.icon} className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <h4 className="font-semibold text-taupe text-sm mb-1">{f.title}</h4>
                    <p className="text-xs text-olive leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right — parallax chat mockup ── */}
          <motion.div style={{ y: chatY }} className="relative">

            <motion.div
              className="relative bg-white border border-silver/50 rounded-2xl shadow-card overflow-hidden"
              initial={{ opacity: 0, y: 60, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 120, damping: 22, delay: 0.2 }}
              style={{ transformPerspective: 1200 }}
            >
              {/* Chat header */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-silver/30 bg-parchment/60">
                <motion.div
                  className="w-9 h-9 rounded-full bg-blush/25 flex items-center justify-center text-blush-dark"
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Icon name="bot" className="w-5 h-5" />
                </motion.div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-taupe">Icybee AI Assistant</div>
                  <div className="text-[11px] text-olive flex items-center gap-1">
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    /> Online · Powered by RAG
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {["bg-red-300", "bg-yellow-300", "bg-green-300"].map((c) => (
                    <div key={c} className={`w-2.5 h-2.5 rounded-full ${c}`} />
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div className="p-5 space-y-3 min-h-[280px]">
                {[
                  { side: "right", text: "What's our Q3 revenue from the uploaded report?" },
                  { side: "left",  text: "Based on your **Q3 Financial Report (p.12)**, total revenue was **$2.4M** — up **34% YoY**. Top contributor: Enterprise tier at $1.1M." },
                  { side: "right", text: "Which segment grew fastest?" },
                ].map((msg, i) => (
                  <motion.div
                    key={i}
                    className={`flex ${msg.side === "right" ? "justify-end" : "justify-start"}`}
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.18, type: "spring", stiffness: 200, damping: 22 }}
                  >
                    <div
                      className={`text-xs rounded-2xl px-4 py-2.5 max-w-[82%] leading-relaxed ${
                        msg.side === "right"
                          ? "bg-taupe text-parchment rounded-br-sm"
                          : "bg-blush/10 border border-blush/25 text-taupe rounded-bl-sm"
                      }`}
                    >
                      {msg.text.replace(/\*\*(.*?)\*\*/g, "$1")}
                    </div>
                  </motion.div>
                ))}

                {/* Typing */}
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.1 }}
                >
                  <div className="bg-parchment border border-silver/50 rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex gap-1.5 items-center">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-olive/50"
                          animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
                          transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.18 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Input */}
              <div className="px-5 pb-5">
                <div className="flex items-center gap-2 bg-parchment border border-silver/50 rounded-xl px-4 py-2.5">
                  <span className="text-silver-dark text-xs flex-1">Ask anything about your business...</span>
                  <motion.button
                    className="w-7 h-7 bg-taupe rounded-lg flex items-center justify-center text-parchment flex-shrink-0"
                    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  >
                    <Icon name="arrow-up" className="w-3.5 h-3.5" strokeWidth={2.25} />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Accuracy badge */}
            <motion.div
              className="absolute -bottom-4 -left-4 bg-white border border-silver/50 rounded-xl shadow-soft px-4 py-2.5 flex items-center gap-2"
              initial={{ opacity: 0, x: -20, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.04 }}
            >
              <div className="w-8 h-8 bg-blush/20 rounded-lg flex items-center justify-center text-blush-dark">
                <Icon name="check" className="w-4 h-4" strokeWidth={2.5} />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-taupe">Accuracy Rate</div>
                <div className="text-xs font-bold text-blush-dark">96.4% on your data</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
