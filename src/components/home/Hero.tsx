"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, PlayCircle, ChevronDown } from "lucide-react";
import Link from "next/link";

/* ── Floating animated background blob ───────────── */
function Blob({
  className,
  animClass,
}: {
  className: string;
  animClass: string;
}) {
  return (
    <div
      className={`absolute rounded-full mix-blend-screen pointer-events-none ${className} ${animClass}`}
      aria-hidden="true"
    />
  );
}

/* ── Mouse-follow glow ───────────────────────────── */
function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0"
      style={{
        background:
          "radial-gradient(circle, rgba(20,184,166,0.06) 0%, rgba(168,85,247,0.04) 50%, transparent 70%)",
        transition: "transform 0.15s ease-out",
      }}
      aria-hidden="true"
    />
  );
}

/* ── Trusted badge logos (text placeholders) ─────── */
const trustedBy = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Stripe",
  "Figma",
  "Notion",
  "Linear",
];

/* ── Hero component ──────────────────────────────── */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const y      = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16"
    >
      <MouseGlow />

      {/* ── Background grid ───────────────────────── */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" aria-hidden="true" />

      {/* ── Animated blobs ────────────────────────── */}
      <Blob
        className="top-[8%] left-[10%] w-[600px] h-[600px] bg-brand-500/15 blur-[120px]"
        animClass="animate-blob-1"
      />
      <Blob
        className="top-[30%] right-[5%] w-[500px] h-[500px] bg-purple-500/15 blur-[120px]"
        animClass="animate-blob-2"
      />
      <Blob
        className="bottom-[5%] left-[30%] w-[400px] h-[400px] bg-brand-400/10 blur-[100px]"
        animClass="animate-blob-3"
      />

      {/* ── Decorative ring ───────────────────────── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/[0.03] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/[0.04] pointer-events-none"
        aria-hidden="true"
      />

      {/* ── Content with parallax ─────────────────── */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 container mx-auto px-4 md:px-6 flex flex-col items-center text-center max-w-5xl"
      >
        {/* Announcement badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark border border-brand-500/30 mb-8 cursor-default select-none"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
          </span>
          <Sparkles className="w-3.5 h-3.5 text-brand-400" />
          <span className="text-xs font-semibold text-brand-300 tracking-wide">
            Introducing ReducateAI 2.0 — Now with AI Tutor
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
          style={{ fontFamily: "var(--font-plus-jakarta)" }}
        >
          Elevate Learning{" "}
          <br className="hidden sm:block" />
          <span
            className="text-gradient animate-gradient"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #2dd4bf 0%, #14b8a6 30%, #a855f7 70%, #c084fc 100%)",
            }}
          >
            with Intelligence
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl leading-relaxed"
        >
          Empower your educational journey with AI-driven insights, hyper-personalized
          learning paths, and a premium platform designed for the modern learner.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          {/* Primary CTA */}
          <Link
            href="#get-started"
            id="hero-cta-primary"
            className="group relative px-8 py-4 rounded-full font-semibold text-base overflow-hidden shadow-2xl shadow-brand-500/30 animate-pulse-glow"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-brand-500 via-brand-400 to-brand-500 bg-[length:200%_auto] group-hover:animate-gradient transition-all" />
            <span className="relative text-white flex items-center gap-2">
              Start Learning Free
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {/* Secondary CTA */}
          <Link
            href="#demo"
            id="hero-cta-demo"
            className="group px-8 py-4 rounded-full font-semibold text-base glass border border-white/10 hover:border-brand-500/40 text-white/80 hover:text-white flex items-center gap-2 transition-all duration-300 hover:bg-white/5"
          >
            <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center group-hover:bg-brand-500/40 transition-colors">
              <PlayCircle className="w-4 h-4 text-brand-400" />
            </div>
            Watch Demo
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-12 flex flex-col items-center gap-3"
        >
          {/* Avatar stack */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              {["AJ","SC","MT","ED","RK"].map((initials, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-[hsl(222,47%,4%)] bg-gradient-to-tr from-brand-500 to-purple-500 flex items-center justify-center text-white text-[10px] font-bold"
                  style={{ zIndex: 5 - i }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="flex gap-0.5 mb-0.5">
                {[1,2,3,4,5].map((s) => (
                  <span key={s} className="text-brand-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-xs text-white/50">
                <span className="text-white font-semibold">50,000+</span> learners trust ReducateAI
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Dashboard mockup ──────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 container mx-auto px-4 md:px-8 mt-16 max-w-5xl"
      >
        {/* Gradient fade at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />

        <div className="glow-border rounded-2xl">
          <div className="rounded-2xl glass-dark border border-white/8 p-3 shadow-[0_40px_100px_rgba(20,184,166,0.15),0_20px_60px_rgba(0,0,0,0.5)]">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-3 pb-3 border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <div className="flex-1 mx-4">
                <div className="h-5 w-64 mx-auto bg-white/5 rounded-md border border-white/5 flex items-center justify-center">
                  <span className="text-white/20 text-[10px]">app.reducateai.com/dashboard</span>
                </div>
              </div>
            </div>

            {/* Mock dashboard content */}
            <div className="rounded-xl bg-[hsl(222,47%,4%)] aspect-video relative flex overflow-hidden p-4 gap-4">
              {/* Sidebar */}
              <div className="hidden md:flex w-36 flex-shrink-0 flex-col gap-2">
                {["Dashboard","Courses","Progress","AI Tutor","Community"].map((item, i) => (
                  <div
                    key={i}
                    className={`px-3 py-2 rounded-lg text-xs font-medium ${
                      i === 0
                        ? "bg-brand-500/20 text-brand-400 border border-brand-500/20"
                        : "text-white/30"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>

              {/* Main area */}
              <div className="flex-1 flex flex-col gap-3">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Courses", val: "12", color: "from-brand-500/20 to-brand-600/5" },
                    { label: "Hours",   val: "48", color: "from-purple-500/20 to-purple-600/5" },
                    { label: "XP",      val: "2.4k", color: "from-brand-400/20 to-brand-500/5" },
                  ].map((s, i) => (
                    <div key={i} className={`rounded-xl bg-gradient-to-br ${s.color} border border-white/5 p-3`}>
                      <div className="text-lg font-bold text-white/90">{s.val}</div>
                      <div className="text-[10px] text-white/40">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Progress bar mocks */}
                <div className="flex-1 glass rounded-xl border border-white/5 p-3 flex flex-col gap-2">
                  {["React Fundamentals","AI/ML Basics","System Design"].map((course, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-20 text-[10px] text-white/40 truncate">{course}</div>
                      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${[72, 45, 28][i]}%` }}
                          transition={{ duration: 1.5, delay: 0.8 + i * 0.2 }}
                          className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full"
                        />
                      </div>
                      <span className="text-[10px] text-brand-400 w-8">{[72,45,28][i]}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Trusted by marquee ────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-10 w-full mt-20"
      >
        <p className="text-center text-xs text-white/30 uppercase tracking-widest mb-6 font-medium">
          Trusted by learners from
        </p>
        <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
          <div className="flex gap-12 animate-scroll px-6 whitespace-nowrap">
            {[...trustedBy, ...trustedBy].map((name, i) => (
              <span
                key={i}
                className="text-white/25 font-bold text-lg tracking-tight hover:text-white/50 transition-colors cursor-default"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Scroll hint ───────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-white/20"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
