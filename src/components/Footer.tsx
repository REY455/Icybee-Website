"use client";
import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/img/logo.png";
import { motion } from "framer-motion";
import Icon, { type IconName } from "./Icon";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Web Development",    href: "#services" },
      { label: "RAG Chatbots",        href: "#services" },
      { label: "AI Agents",           href: "#services" },
      { label: "SaaS MVPs",           href: "#services" },
      { label: "API Development",     href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Process",    href: "#process" },
      { label: "Features",       href: "#features" },
      { label: "Pricing",        href: "#pricing" },
      { label: "Testimonials",   href: "#testimonials" },
      { label: "Contact",        href: "#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "hello@icybee.ai", href: "mailto:hello@icybee.ai" },
      { label: "Twitter / X",     href: "#" },
      { label: "LinkedIn",        href: "#" },
      { label: "GitHub",          href: "#" },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 160, damping: 22 } },
};

export default function Footer() {
  return (
    <footer className="bg-taupe-dark border-t border-parchment/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={containerVariants}
        >
          {/* Brand */}
          <motion.div className="sm:col-span-2 lg:col-span-1" variants={itemVariants}>
            <Link href="/" className="font-serif text-xl font-bold text-parchment flex items-center gap-2 mb-4">
              <motion.span
                className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center"
                whileHover={{ scale: 1.12, rotate: 6 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Image src={logo} width={40} height={40} alt="Icybee logo" />
              </motion.span>
              Icybee
            </Link>
            <p className="text-silver/60 text-sm leading-relaxed max-w-xs">
              AI-first development studio helping ambitious founders ship smarter
              products, faster. From RAG chatbots to full SaaS platforms.
            </p>
            <div className="flex gap-2.5 mt-6">
              {([
                { icon: "twitter", name: "Twitter" },
                { icon: "linkedin", name: "LinkedIn" },
                { icon: "github", name: "GitHub" },
              ] as { icon: IconName; name: string }[]).map((s) => (
                <motion.a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="w-9 h-9 bg-parchment/[0.05] border border-parchment/[0.08] rounded-lg flex items-center justify-center text-parchment/40"
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(224,175,160,0.18)", borderColor: "rgba(224,175,160,0.3)", color: "rgb(244,243,238)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon name={s.icon} className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {columns.map((col) => (
            <motion.div key={col.title} variants={itemVariants}>
              <h4 className="text-[10px] font-bold uppercase tracking-[3px] text-silver/45 mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <motion.a
                      href={l.href}
                      className="text-sm text-silver/55 hover:text-parchment transition-colors inline-block"
                      whileHover={{ x: 3 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {l.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <div className="h-px bg-parchment/[0.07] mb-8" />

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-xs text-silver/35">© {new Date().getFullYear()} Icybee. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <motion.a
                key={l}
                href="#"
                className="text-xs text-silver/35 hover:text-silver/70 transition-colors"
                whileHover={{ scale: 1.03 }}
              >
                {l}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
