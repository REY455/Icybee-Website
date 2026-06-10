"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Icon from "./Icon";

const plans = [
  {
    name: "Starter",
    price: "$999",
    period: "one-time project",
    desc: "Perfect for landing pages, portfolio sites, and simple chatbot integrations.",
    features: ["1 landing page or website", "1 AI chatbot integration", "Mobile responsive design", "Basic SEO setup", "1 revision round", "7-day delivery", "7-day post-launch support"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Growth",
    price: "$2,999",
    period: "per project",
    desc: "Full-stack web app with RAG chatbot, auth system, and admin dashboard.",
    features: ["Full web application", "RAG chatbot with your data", "Auth & user management", "Admin dashboard", "REST API development", "3 revision rounds", "14-day delivery", "30-day post-launch support"],
    cta: "Get Started",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "tailored engagement",
    desc: "Complex SaaS platforms, multi-agent AI systems, and long-term partnerships.",
    features: ["Everything in Growth", "Multi-agent AI systems", "Custom integrations", "Dedicated dev team", "SLA guarantee", "Unlimited revisions", "Ongoing retainer available"],
    cta: "Let's Talk",
    featured: false,
  },
];

function PricingCard({ plan, index }: { plan: typeof plans[0]; index: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 30 });
  const sy = useSpring(my, { stiffness: 200, damping: 30 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 150, damping: 22, delay: index * 0.1 }}
      style={plan.featured ? {} : { x: sx, y: sy }}
      onMouseMove={!plan.featured ? (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left - r.width  / 2) * 0.06);
        my.set((e.clientY - r.top  - r.height / 2) * 0.06);
      } : undefined}
      onMouseLeave={!plan.featured ? () => { mx.set(0); my.set(0); } : undefined}
      className="relative h-full"
    >
      {/* Featured card: continuous subtle float */}
      <motion.div
        animate={plan.featured ? { y: [0, -6, 0] } : {}}
        transition={plan.featured ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : {}}
        className={`relative h-full flex flex-col rounded-2xl p-7 overflow-hidden ${
          plan.featured
            ? "bg-taupe shadow-[0_24px_80px_rgba(70,63,58,0.22)]"
            : "bg-parchment border border-silver/40 hover:border-blush/40 hover:shadow-soft transition-shadow duration-300"
        }`}
      >

        {/* Featured badge */}
        {plan.featured && (
          <motion.div
            className="absolute -top-[1px] left-1/2 -translate-x-1/2 px-4 py-1 rounded-b-full text-[10px] font-bold uppercase tracking-widest btn-shimmer text-white"
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Most Popular
          </motion.div>
        )}

        {/* Plan name */}
        <div className={`text-xs font-bold uppercase tracking-[3px] mb-3 ${plan.featured ? "text-blush" : "text-olive"}`}>
          {plan.name}
        </div>

        {/* Price */}
        <motion.div
          className={`font-serif text-5xl font-bold tracking-tight mb-1 ${plan.featured ? "text-parchment" : "text-taupe"}`}
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.2 + index * 0.1 }}
        >
          {plan.price}
        </motion.div>
        <div className={`text-xs font-medium mb-5 ${plan.featured ? "text-silver" : "text-olive"}`}>{plan.period}</div>

        <div className={`h-px mb-5 ${plan.featured ? "bg-parchment/10" : "bg-silver/40"}`} />
        <p className={`text-sm leading-relaxed mb-6 ${plan.featured ? "text-silver" : "text-olive"}`}>{plan.desc}</p>

        {/* Features */}
        <motion.ul
          className="space-y-2.5 mb-8 flex-1"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05, delayChildren: 0.3 + index * 0.1 } } }}
        >
          {plan.features.map((f) => (
            <motion.li
              key={f}
              variants={{
                hidden: { opacity: 0, x: -12 },
                visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 200, damping: 20 } },
              }}
              className={`flex items-start gap-2.5 text-sm ${plan.featured ? "text-parchment/80" : "text-olive"}`}
            >
              <Icon name="check" strokeWidth={2.5} className={`mt-0.5 w-3.5 h-3.5 flex-shrink-0 ${plan.featured ? "text-blush" : "text-blush-dark"}`} />
              {f}
            </motion.li>
          ))}
        </motion.ul>

        {/* CTA */}
        <motion.a
          href="#contact"
          className={`block w-full text-center font-semibold py-3.5 rounded-xl text-sm relative overflow-hidden ${
            plan.featured
              ? "btn-shimmer text-white shadow-[0_8px_30px_rgba(224,175,160,0.3)]"
              : "bg-taupe text-parchment hover:bg-taupe-light transition-colors"
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          {plan.cta} →
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32 px-5 sm:px-8 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            className="text-xs font-bold uppercase tracking-[3px] text-blush block mb-3"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Pricing
          </motion.span>
          <div className="overflow-hidden">
            <motion.h2
              className="font-serif text-4xl sm:text-5xl font-bold text-taupe mt-1 mb-4 leading-tight tracking-tight"
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 150, damping: 20, delay: 0.08 }}
            >
              Simple, transparent pricing
            </motion.h2>
          </div>
          <motion.p
            className="text-olive"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            No retainers, no hidden fees. Project-based pricing with clear deliverables you can rely on.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => <PricingCard key={plan.name} plan={plan} index={i} />)}
        </div>

        <motion.p
          className="text-center text-xs text-silver mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          Need something custom?{" "}
          <a href="#contact" className="text-blush-dark underline underline-offset-2 hover:text-blush transition-colors">
            Drop us a message
          </a>{" "}
          and we&apos;ll craft a tailored solution.
        </motion.p>
      </div>
    </section>
  );
}
