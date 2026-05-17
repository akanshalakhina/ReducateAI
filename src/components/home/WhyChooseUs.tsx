"use client";

import { motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { SectionBadge, SectionHeading, SectionSubheading } from "@/components/ui/SectionHeader";

const benefits = [
  {
    title: "Industry-Ready Curriculum",
    description: "Learn exactly what top tech companies are actively hiring for — updated every quarter.",
  },
  {
    title: "1-on-1 AI + Human Mentorship",
    description: "Personalized guidance from your 24/7 AI tutor, backed by seasoned industry professionals.",
  },
  {
    title: "Real-World Capstone Projects",
    description: "Build a portfolio that solves actual business problems — not just toy tutorials.",
  },
  {
    title: "Placement & Career Support",
    description: "Resume reviews, mock interviews, referral network, and direct placement assistance.",
  },
];

const comparison = [
  { label: "Placement Rate",    traditional: "~20%",   reducate: "94%" },
  { label: "Completion Rate",   traditional: "~15%",   reducate: "85%" },
  { label: "Hands-on Practice", traditional: "Low",     reducate: "Very High" },
  { label: "Mentor Support",    traditional: "Rare",    reducate: "24/7 AI + Live" },
  { label: "Project Portfolio", traditional: "Minimal", reducate: "10+ Projects" },
  { label: "Community",         traditional: "Forum",   reducate: "Global + Live" },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-28 relative overflow-hidden">
      {/* Top separator line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
      <div className="absolute inset-0 bg-[hsl(222,47%,3%)] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <SectionBadge>✦ Why Choose Us</SectionBadge>
          <SectionHeading className="mb-4">
            Built different.{" "}
            <span className="text-brand-400">Proven</span> results.
          </SectionHeading>
          <SectionSubheading>
            We go beyond traditional online courses. Our ecosystem bridges the
            gap between learning and employment.
          </SectionSubheading>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* ── Benefits list ───────────────── */}
          <div className="space-y-5">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 4 }}
                className="group flex gap-4 glass-card rounded-2xl p-5 border border-white/5 hover:border-brand-500/25 transition-all duration-300 cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-500/15 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/30 transition-colors mt-0.5">
                  <CheckCircle2 className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1 group-hover:text-brand-300 transition-colors">
                    {benefit.title}
                  </h4>
                  <p className="text-white/55 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── Comparison card ─────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/10 to-purple-500/10 blur-3xl rounded-full pointer-events-none" />

            <div className="relative glass-dark rounded-3xl p-8 border border-white/10 shadow-2xl shadow-black/50">
              {/* Header row */}
              <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-white/5">
                <div className="text-white/30 text-sm font-medium">Metric</div>
                <div className="text-center">
                  <span className="text-xs font-semibold text-white/40 bg-white/5 px-2 py-1 rounded-full">
                    Traditional
                  </span>
                </div>
                <div className="text-center">
                  <span className="text-xs font-semibold text-brand-400 bg-brand-500/10 border border-brand-500/20 px-2 py-1 rounded-full">
                    ReducateAI
                  </span>
                </div>
              </div>

              {/* Comparison rows */}
              <div className="space-y-4">
                {comparison.map((row, i) => {
                  const isGood = (v: string) =>
                    !["Low", "Rare", "Minimal", "Forum", "~20%", "~15%"].includes(v);

                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.07 }}
                      className="grid grid-cols-3 gap-4 items-center py-2 rounded-xl hover:bg-white/[0.02] transition-colors px-2 -mx-2"
                    >
                      <span className="text-white/50 text-sm">{row.label}</span>
                      <div className="flex justify-center">
                        <span className="text-white/30 text-sm flex items-center gap-1">
                          <X className="w-3.5 h-3.5 text-red-500/50" />
                          {row.traditional}
                        </span>
                      </div>
                      <div className="flex justify-center">
                        <span className="text-brand-400 text-sm font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {row.reducate}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* CTA inside card */}
              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <p className="text-white/40 text-sm mb-3">
                  Join 50,000+ learners already accelerating their careers
                </p>
                <button
                  id="why-us-cta"
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-brand-500 to-brand-400 text-white font-semibold text-sm hover:shadow-lg hover:shadow-brand-500/25 transition-shadow"
                >
                  Start for Free →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}
