"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import Icon, { type IconName } from "./Icon";

const services = [
  "Web Development", "RAG Chatbot", "AI Agents & Automation",
  "SaaS MVP Development", "API & Backend", "AI Dashboard", "Other / Not Sure",
];

const budgets = ["Under $1K", "$1K – $3K", "$3K – $10K", "$10K – $25K", "$25K+"];

const contactInfo: { icon: IconName; label: string; value: string; href: string }[] = [
  { icon: "mail",    label: "Email",          value: "hello@icybee.ai",    href: "mailto:hello@icybee.ai" },
  { icon: "map-pin", label: "Location",        value: "Remote · Worldwide",  href: "#" },
  { icon: "clock",   label: "Response Time",   value: "Within 24 hours",     href: "#" },
];

/* Floating label input */
function FloatingInput({
  type = "text", name, label, placeholder, value, onChange, required, delay = 0,
}: {
  type?: string; name: string; label: string; placeholder: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean; delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 160, damping: 22, delay }}
    >
      <label className="block text-[11px] font-semibold text-silver/60 uppercase tracking-wider mb-1.5">{label}{required && " *"}</label>
      <motion.input
        type={type} name={name} placeholder={placeholder} value={value} onChange={onChange} required={required}
        className="w-full bg-parchment/[0.07] border border-parchment/12 rounded-xl px-4 py-3 text-sm text-parchment placeholder:text-silver/25 outline-none transition-all duration-200"
        whileFocus={{ scale: 1.005, borderColor: "rgba(224,175,160,0.6)", boxShadow: "0 0 0 3px rgba(224,175,160,0.12)" }}
      />
    </motion.div>
  );
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "6%"]), { stiffness: 80, damping: 20 });

  const [form, setForm] = useState({ name: "", email: "", service: "", budget: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1600));
    setStatus("sent");
  };

  return (
    <section ref={sectionRef} id="contact" className="py-24 sm:py-32 px-5 sm:px-8 bg-taupe relative overflow-hidden">
      {/* Parallax dot-grid */}
      <motion.div
        className="absolute inset-0 pointer-events-none dot-grid text-parchment opacity-[0.04]"
        style={{ y: bgY, backgroundSize: "30px 30px" }}
      />


      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* ── Left ── */}
          <div>
            <motion.span
              className="text-xs font-bold uppercase tracking-[3px] text-blush block mb-3"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Get In Touch
            </motion.span>
            <div className="overflow-hidden">
              <motion.h2
                className="font-serif text-4xl sm:text-5xl font-bold text-parchment mt-1 mb-5 leading-tight tracking-tight"
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 150, damping: 20, delay: 0.08 }}
              >
                Let&apos;s build something
                <br />
                <motion.span
                  className="italic gradient-blush"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  extraordinary.
                </motion.span>
              </motion.h2>
            </div>

            <motion.p
              className="text-silver/80 leading-relaxed mb-10"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              Book a free 30-minute discovery call or drop a message. No commitment —
              just a conversation about what you&apos;re building and how we can make it real.
            </motion.p>

            {/* Contact info */}
            <div className="space-y-4 mb-10">
              {contactInfo.map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 160, damping: 22, delay: 0.3 + i * 0.09 }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 group"
                >
                  <motion.div
                    className="w-10 h-10 bg-parchment/[0.08] border border-parchment/10 rounded-lg flex items-center justify-center text-blush-light flex-shrink-0"
                    whileHover={{ backgroundColor: "rgba(224,175,160,0.18)", scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon name={c.icon} className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-silver/50">{c.label}</div>
                    <div className="text-sm font-medium text-parchment/85 group-hover:text-blush-light transition-colors">{c.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social */}
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              {([
                { icon: "twitter", name: "Twitter" },
                { icon: "linkedin", name: "LinkedIn" },
                { icon: "github", name: "GitHub" },
              ] as { icon: IconName; name: string }[]).map((s) => (
                <motion.a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="w-10 h-10 bg-parchment/[0.07] border border-parchment/10 rounded-lg flex items-center justify-center text-parchment/60"
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(224,175,160,0.18)", borderColor: "rgba(224,175,160,0.3)", color: "rgb(244,243,238)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Icon name={s.icon} className="w-[18px] h-[18px]" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* ── Right — Form ── */}
          <motion.div
            className="bg-parchment/[0.06] border border-parchment/10 rounded-2xl p-7 sm:p-8 overflow-hidden"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 120, damping: 22, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 22 }}
                  className="flex flex-col items-center justify-center h-full min-h-[420px] text-center gap-4"
                >
                  <motion.div
                    className="w-16 h-16 bg-blush/20 rounded-full flex items-center justify-center text-blush"
                    animate={{ scale: [0.8, 1.1, 1] }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Icon name="check" className="w-8 h-8" strokeWidth={2.5} />
                  </motion.div>
                  <h3 className="font-serif text-2xl font-bold text-parchment">Message sent!</h3>
                  <p className="text-silver text-sm max-w-xs leading-relaxed">
                    Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <motion.button
                    onClick={() => { setStatus("idle"); setForm({ name:"", email:"", service:"", budget:"", message:"" }); }}
                    className="mt-2 text-xs text-blush underline underline-offset-2"
                    whileHover={{ scale: 1.05 }}
                  >
                    Send another message
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FloatingInput name="name" label="Full Name" placeholder="Jane Doe" value={form.name} onChange={onChange} required delay={0} />
                    <FloatingInput type="email" name="email" label="Email Address" placeholder="jane@company.com" value={form.email} onChange={onChange} required delay={0.06} />
                  </div>

                  {[
                    { name: "service", label: "Service Needed",    options: services },
                    { name: "budget",  label: "Estimated Budget",   options: budgets },
                  ].map(({ name, label, options }, i) => (
                    <motion.div
                      key={name}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 160, damping: 22, delay: 0.12 + i * 0.06 }}
                    >
                      <label className="block text-[11px] font-semibold text-silver/60 uppercase tracking-wider mb-1.5">{label}</label>
                      <select
                        name={name}
                        value={form[name as keyof typeof form]}
                        onChange={onChange}
                        className="w-full bg-parchment/[0.07] border border-parchment/12 rounded-xl px-4 py-3 text-sm text-parchment focus:outline-none focus:border-blush/50 focus:ring-2 focus:ring-blush/12 transition-all appearance-none cursor-pointer"
                        style={{ colorScheme: "dark" }}
                      >
                        <option value="" disabled className="bg-taupe">Select...</option>
                        {options.map((o) => <option key={o} value={o} className="bg-taupe">{o}</option>)}
                      </select>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 160, damping: 22, delay: 0.28 }}
                  >
                    <label className="block text-[11px] font-semibold text-silver/60 uppercase tracking-wider mb-1.5">Your Project *</label>
                    <motion.textarea
                      name="message" required rows={4}
                      placeholder="Describe what you're building, your timeline, and any specific challenges..."
                      value={form.message}
                      onChange={onChange}
                      className="w-full bg-parchment/[0.07] border border-parchment/12 rounded-xl px-4 py-3 text-sm text-parchment placeholder:text-silver/25 outline-none resize-none transition-all duration-200"
                      whileFocus={{ scale: 1.005, borderColor: "rgba(224,175,160,0.6)", boxShadow: "0 0 0 3px rgba(224,175,160,0.12)" }}
                    />
                  </motion.div>

                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full btn-shimmer text-white font-semibold py-4 rounded-xl text-sm shadow-[0_8px_30px_rgba(224,175,160,0.2)] flex items-center justify-center gap-2 disabled:opacity-60"
                    whileHover={{ scale: 1.02, boxShadow: "0 12px 40px rgba(224,175,160,0.35)" }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.34 }}
                  >
                    {status === "sending" ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>Send Message <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}><Icon name="arrow-right" className="w-4 h-4" strokeWidth={2.25} /></motion.span></>
                    )}
                  </motion.button>

                  <p className="text-[11px] text-silver/35 text-center">We reply within 24 hours · No spam, ever</p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
