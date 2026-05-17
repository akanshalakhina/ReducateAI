"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, BookOpen, Trophy, Rocket, Star, Globe } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const stats = [
  {
    label: "Active Students",
    value: 50000,
    suffix: "+",
    prefix: "",
    icon: Users,
    color: "from-brand-500/20 to-brand-600/5",
    iconColor: "text-brand-400",
    desc: "Learning every day",
  },
  {
    label: "Premium Courses",
    value: 120,
    suffix: "+",
    prefix: "",
    icon: BookOpen,
    color: "from-purple-500/20 to-purple-600/5",
    iconColor: "text-purple-400",
    desc: "Across 12 domains",
  },
  {
    label: "Placement Rate",
    value: 94,
    suffix: "%",
    prefix: "",
    icon: Trophy,
    color: "from-amber-500/20 to-amber-600/5",
    iconColor: "text-amber-400",
    desc: "In top tech companies",
  },
  {
    label: "Countries Reached",
    value: 45,
    suffix: "+",
    prefix: "",
    icon: Globe,
    color: "from-sky-500/20 to-sky-600/5",
    iconColor: "text-sky-400",
    desc: "Global learner network",
  },
  {
    label: "Satisfaction Score",
    value: 4.9,
    suffix: "/5",
    prefix: "",
    icon: Star,
    color: "from-emerald-500/20 to-emerald-600/5",
    iconColor: "text-emerald-400",
    desc: "Average rating",
  },
  {
    label: "Career Accelerated",
    value: 12000,
    suffix: "+",
    prefix: "",
    icon: Rocket,
    color: "from-rose-500/20 to-rose-600/5",
    iconColor: "text-rose-400",
    desc: "Promotions & new roles",
  },
];

const features = [
  "Hyper-personalized AI learning paths",
  "Real-time progress tracking & analytics",
  "Interactive browser-based coding environments",
  "Expert-led live masterclasses",
  "24/7 AI mentor support",
  "Dedicated career placement assistance",
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* ── Section bg accent ─────────────────── */}
      <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* ── Top: text + checklist ───────────── */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-brand-400 text-sm font-medium mb-6">
              About ReducateAI
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] mb-6"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              Redefining the{" "}
              <span
                className="text-gradient"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #2dd4bf, #a855f7)",
                }}
              >
                Educational
              </span>{" "}
              Experience
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              At ReducateAI, we believe education should adapt to the learner — not the other way
              around. Our platform leverages cutting-edge AI to create personalized, engaging, and
              effective learning journeys that empower students to reach their full potential.
            </p>

            <ul className="space-y-3 mb-10" role="list">
              {features.map((feature, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-center gap-3 group"
                >
                  <span className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/40 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-brand-400" />
                  </span>
                  <span className="text-white/75 group-hover:text-white transition-colors">
                    {feature}
                  </span>
                </motion.li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              id="about-learn-more"
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-brand-500 to-brand-400 text-white font-semibold shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 transition-shadow"
            >
              Our Story →
            </motion.button>
          </motion.div>

          {/* Right: decorative visual */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative lg:pl-8"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/10 to-purple-500/10 blur-3xl rounded-full" />
            <div className="relative glass-card rounded-3xl p-8 border border-white/8">
              {/* Mock AI chat interface */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-400 flex items-center justify-center">
                  <span className="text-white text-lg font-bold">AI</span>
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">AI Tutor</div>
                  <div className="text-xs text-brand-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
                    Online & ready
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-end">
                  <div className="bg-brand-500/20 border border-brand-500/20 text-white/80 text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[80%]">
                    Can you explain recursion with a real example?
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-500 to-brand-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-1">
                    AI
                  </div>
                  <div className="glass border border-white/8 text-white/70 text-sm px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-[80%]">
                    Sure! Think of recursion like Russian nesting dolls 🪆. Each doll contains a smaller version of itself…
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <div className="flex-1 glass border border-white/8 rounded-xl px-4 py-2.5 text-white/30 text-sm">
                  Ask anything...
                </div>
                <button className="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center text-brand-400 hover:bg-brand-500/40 transition-colors">
                  →
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Stats grid ──────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`group relative glass-card rounded-2xl p-5 border border-white/5 hover:border-brand-500/20 bg-gradient-to-br ${stat.color} transition-all duration-300 cursor-default`}
              >
                <Icon className={`w-5 h-5 ${stat.iconColor} mb-3 group-hover:scale-110 transition-transform`} />
                <div className="text-2xl font-bold text-white mb-0.5">
                  {inView && (
                    <AnimatedCounter
                      to={stat.value}
                      suffix={stat.suffix}
                      prefix={stat.prefix}
                      duration={1.8}
                    />
                  )}
                </div>
                <div className="text-xs font-semibold text-white/80 mb-1">{stat.label}</div>
                <div className="text-xs text-white/40">{stat.desc}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
