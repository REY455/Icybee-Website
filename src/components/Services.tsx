"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Icon, { type IconName } from "./Icon";

const services: {
  icon: IconName;
  title: string;
  desc: string;
  tags: string[];
  accent: string;
}[] = [
  {
    icon: "globe",
    title: "Web Development",
    desc: "Pixel-perfect, performant websites and web apps built with modern frameworks. SEO-optimised and conversion-focused from day one.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    accent: "bg-blush/20",
  },
  {
    icon: "bot",
    title: "RAG Chatbots",
    desc: "Intelligent chatbots powered by retrieval-augmented generation. Feed your docs, PDFs, or databases — get accurate, context-aware answers.",
    tags: ["LangChain", "Pinecone", "OpenAI", "Claude"],
    accent: "bg-silver/25",
  },
  {
    icon: "link",
    title: "API & Backend",
    desc: "Scalable REST and GraphQL APIs with secure auth, real-time capabilities, and cloud-native infrastructure that scales with your growth.",
    tags: ["Node.js", "FastAPI", "PostgreSQL", "Redis"],
    accent: "bg-parchment-dark",
  },
  {
    icon: "brain",
    title: "AI Agents & Automation",
    desc: "Custom AI agents that automate complex workflows — from lead qualification and content generation to full data processing pipelines.",
    tags: ["LangGraph", "Autogen", "n8n", "Zapier"],
    accent: "bg-blush/15",
  },
  {
    icon: "monitor",
    title: "SaaS MVP Development",
    desc: "End-to-end SaaS product development with auth, billing, and dashboards. Ship a production-ready product in weeks, not months.",
    tags: ["Supabase", "Stripe", "Auth.js", "Vercel"],
    accent: "bg-silver/20",
  },
  {
    icon: "chart",
    title: "AI Dashboards",
    desc: "Interactive dashboards powered by AI insights. Turn raw business data into actionable intelligence with real-time visualisations.",
    tags: ["D3.js", "Recharts", "Langfuse", "Grafana"],
    accent: "bg-parchment-dark",
  },
];

/* ── 3D-tilt card ── */
function TiltCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-80, 80], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-80, 80], [-10, 10]), { stiffness: 300, damping: 30 });
  const brightness = useTransform(x, [-80, 0, 80], [0.97, 1, 1.03]);

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width  / 2);
    y.set(e.clientY - rect.top  - rect.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 160, damping: 22, delay: index * 0.08 }}
      className="perspective"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouse}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, filter: useTransform(brightness, (v) => `brightness(${v})`), transformStyle: "preserve-3d" }}
        whileHover={{ z: 20 }}
        className="group relative bg-white border border-silver/40 hover:border-blush/50 rounded-2xl p-7 h-full cursor-default shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden"
      >
        {/* Shimmer on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          style={{
            background:
              "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(224,175,160,0.07) 0%, transparent 60%)",
          }}
        />

        {/* Top accent */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-0.5 bg-blush-dark origin-left"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Icon */}
        <motion.div
          className={`w-12 h-12 ${service.accent} rounded-xl flex items-center justify-center text-blush-dark mb-5`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          style={{ transform: "translateZ(20px)" }}
        >
          <Icon name={service.icon} className="w-6 h-6" />
        </motion.div>

        <h3 className="font-serif text-lg font-semibold text-taupe mb-2.5" style={{ transform: "translateZ(10px)" }}>
          {service.title}
        </h3>
        <p className="text-sm text-olive leading-relaxed mb-5">{service.desc}</p>

        {/* Tags */}
        <motion.div
          className="flex flex-wrap gap-1.5"
          initial="hidden"
          whileHover="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.04 } },
          }}
        >
          {service.tags.map((tag) => (
            <motion.span
              key={tag}
              variants={{
                hidden: { opacity: 0.7, scale: 0.97 },
                visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300 } },
              }}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-parchment-dark text-olive border border-silver/50"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 px-5 sm:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <motion.span
            className="text-xs font-bold uppercase tracking-[3px] text-blush block mb-3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            What We Build
          </motion.span>

          <div className="overflow-hidden">
            <motion.h2
              className="font-serif text-4xl sm:text-5xl font-bold text-taupe leading-tight tracking-tight mb-4"
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 150, damping: 20, delay: 0.1 }}
            >
              Services built for
              <br />
              <span className="italic text-olive">the AI era</span>
            </motion.h2>
          </div>

          <motion.p
            className="text-olive leading-relaxed text-base sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            From intelligent chatbots to full-stack web platforms, we deliver
            AI-powered solutions tailored to your exact business needs.
          </motion.p>
        </div>

        {/* 3D tilt grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <TiltCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
