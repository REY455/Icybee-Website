"use client";
import { motion } from "framer-motion";

const reviews = [
  {
    stars: 5,
    text: "Icybee built our RAG-powered support bot in under 3 weeks. It now handles 80% of customer queries automatically — support costs dropped by half and satisfaction scores jumped.",
    name: "Sarah Chen",
    role: "CTO at NexaFlow",
    initials: "SC",
    avatarBg: "bg-blush-dark",
  },
  {
    stars: 5,
    text: "The team delivered our entire SaaS MVP — auth, billing, dashboard, and AI features — in 3 weeks. Exceptional quality, clean codebase, and outstanding communication throughout.",
    name: "Marcus Adeyemi",
    role: "Founder at DataPulse",
    initials: "MA",
    avatarBg: "bg-taupe",
  },
  {
    stars: 5,
    text: "We went from raw idea to live product in 4 weeks flat. The AI dashboard they built processes data in real-time. Our investors were genuinely blown away at demo day.",
    name: "Priya Nair",
    role: "CEO at Vantix AI",
    initials: "PN",
    avatarBg: "bg-olive",
  },
];

const trustMetrics = [
  { value: "50+",    label: "Projects shipped" },
  { value: "98%",    label: "Client satisfaction" },
  { value: "< 4wk",  label: "Average delivery" },
  { value: "0",      label: "Missed deadlines" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32 px-5 sm:px-8 bg-parchment relative overflow-hidden">

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.span
            className="text-xs font-bold uppercase tracking-[3px] text-blush block mb-3"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Testimonials
          </motion.span>
          <div className="overflow-hidden">
            <motion.h2
              className="font-serif text-4xl sm:text-5xl font-bold text-taupe mt-1 mb-4 leading-tight tracking-tight"
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 150, damping: 20, delay: 0.08 }}
            >
              Trusted by builders
              <br />
              <span className="italic text-olive">worldwide</span>
            </motion.h2>
          </div>
          <motion.p
            className="text-olive"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Don&apos;t take our word for it — hear from founders and technical
            leaders who&apos;ve shipped with Icybee.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 150, damping: 22, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="bg-white border border-silver/40 hover:border-blush/35 rounded-2xl p-6 flex flex-col shadow-card hover:shadow-card-hover transition-shadow duration-300 cursor-default"
            >
              {/* Stars */}
              <motion.div
                className="flex gap-0.5 mb-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 + i * 0.1 } } }}
              >
                {Array(r.stars).fill(0).map((_, si) => (
                  <motion.svg
                    key={si}
                    className="w-4 h-4 fill-blush"
                    viewBox="0 0 20 20"
                    variants={{
                      hidden: { opacity: 0, scale: 0, rotate: -20 },
                      visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 18 } },
                    }}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </motion.div>

              {/* Quote mark */}
              <motion.div
                className="font-serif text-5xl text-blush/25 leading-none -mt-2 mb-1"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
              >
                "
              </motion.div>

              <p className="text-sm text-olive leading-relaxed mb-6 flex-1">{r.text}</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-silver/30">
                <motion.div
                  className={`w-10 h-10 rounded-full ${r.avatarBg} flex items-center justify-center text-xs font-bold text-parchment flex-shrink-0`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {r.initials}
                </motion.div>
                <div>
                  <div className="text-sm font-semibold text-taupe">{r.name}</div>
                  <div className="text-xs text-olive">{r.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust metrics */}
        <motion.div
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          {trustMetrics.map((m, i) => (
            <motion.div
              key={m.label}
              className="text-center"
              whileHover={{ scale: 1.06 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="font-serif text-2xl font-bold gradient-blush">{m.value}</div>
              <div className="text-xs text-silver mt-0.5">{m.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
