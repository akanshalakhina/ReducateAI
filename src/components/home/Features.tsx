"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit, LineChart, Video, Code2, MessageSquare, Globe,
  Zap, Shield, Target, ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionBadge, SectionHeading, SectionSubheading } from "@/components/ui/SectionHeader";

const features = [
  {
    id: "ai-mentorship",
    title: "AI-Powered Mentorship",
    description:
      "Get 24/7 personalised guidance from our advanced AI mentor trained on top educational content worldwide. Adapts to your learning style in real-time.",
    icon: BrainCircuit,
    span: "md:col-span-2 md:row-span-2",
    accent: "from-brand-900/50 to-brand-800/10",
    glow: "rgba(20,184,166,0.12)",
    tag: "Most Popular",
  },
  {
    id: "interactive-coding",
    title: "Interactive Coding",
    description: "Write, test, and debug code directly in your browser with AI-powered real-time feedback and auto-hints.",
    icon: Code2,
    span: "",
    accent: "from-zinc-900/80 to-zinc-900/20",
    glow: "rgba(168,85,247,0.10)",
  },
  {
    id: "live-masterclasses",
    title: "Live Masterclasses",
    description: "Join interactive live sessions with top industry experts — with Q&A, polls, and recordings.",
    icon: Video,
    span: "",
    accent: "from-zinc-900/80 to-zinc-900/20",
    glow: "rgba(20,184,166,0.08)",
  },
  {
    id: "global-community",
    title: "Global Community",
    description: "Connect, build, and learn with peers across 45+ countries in dedicated topic rooms.",
    icon: Globe,
    span: "",
    accent: "from-zinc-900/80 to-zinc-900/20",
    glow: "rgba(56,189,248,0.08)",
  },
  {
    id: "progress-analytics",
    title: "Progress Analytics",
    description: "Visualise your learning journey with detailed, beautiful analytics and weekly insights.",
    icon: LineChart,
    span: "",
    accent: "from-zinc-900/80 to-zinc-900/20",
    glow: "rgba(250,204,21,0.06)",
  },
  {
    id: "instant-doubts",
    title: "Instant Doubt Resolution",
    description: "Resolve any query instantly — our AI answers in <3 seconds, with human backup always available.",
    icon: MessageSquare,
    span: "md:col-span-2",
    accent: "from-purple-900/30 to-purple-800/5",
    glow: "rgba(168,85,247,0.12)",
  },
];

export function Features() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="programs" className="py-28 relative overflow-hidden">
      {/* Section background */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <SectionBadge>✦ Features & Programs</SectionBadge>
          <SectionHeading className="mb-4">
            Everything you need to{" "}
            <span className="text-brand-400">excel</span>
          </SectionHeading>
          <SectionSubheading>
            A comprehensive suite of cutting-edge tools designed to accelerate
            your learning and prepare you for the future of technology.
          </SectionSubheading>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[260px] gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const isHovered = hoveredId === feature.id;

            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onHoverStart={() => setHoveredId(feature.id)}
                onHoverEnd={() => setHoveredId(null)}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border border-white/6 p-7",
                  "flex flex-col cursor-pointer transition-all duration-500",
                  `bg-gradient-to-br ${feature.accent}`,
                  feature.span,
                  isHovered ? "border-brand-500/30 shadow-xl" : ""
                )}
                style={{
                  boxShadow: isHovered
                    ? `0 0 60px ${feature.glow}, 0 20px 40px rgba(0,0,0,0.3)`
                    : "none",
                }}
                aria-label={feature.title}
              >
                {/* Background radial glow on hover */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  animate={{
                    background: isHovered
                      ? `radial-gradient(circle at 30% 30%, ${feature.glow}, transparent 70%)`
                      : "none",
                  }}
                  transition={{ duration: 0.4 }}
                />

                {/* Popular tag */}
                {feature.tag && (
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-400 text-xs font-semibold">
                    {feature.tag}
                  </span>
                )}

                {/* Icon */}
                <div
                  className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300",
                    "bg-white/5 text-white/60",
                    "group-hover:bg-brand-500/20 group-hover:text-brand-400 group-hover:scale-110"
                  )}
                >
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors">
                    {feature.description}
                  </p>
                </div>

                {/* Hover arrow */}
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -8 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 flex items-center gap-1.5 text-brand-400 text-sm font-medium"
                >
                  Learn more <ArrowUpRight className="w-4 h-4" />
                </motion.div>

                {/* Decorative corner gradient */}
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-white/[0.02] to-transparent pointer-events-none" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
