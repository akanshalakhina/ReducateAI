"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionBadge, SectionHeading, SectionSubheading } from "@/components/ui/SectionHeader";

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Frontend Developer",
    company: "TechCorp",
    content:
      "ReducateAI completely transformed my learning approach. The AI mentorship felt like having a senior developer guiding me 24/7. I went from zero to landing my first job in 5 months.",
    avatar: "AJ",
    rating: 5,
    gradient: "from-brand-500 to-brand-400",
  },
  {
    name: "Sarah Chen",
    role: "UX Designer",
    company: "Figma",
    content:
      "The UI/UX of this platform is incredible — and I'm a designer! It makes learning complex topics genuinely enjoyable. The AI tutor actually understands design principles.",
    avatar: "SC",
    rating: 5,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "Michael Torres",
    role: "Full Stack Engineer",
    company: "Stripe",
    content:
      "I was stuck in tutorial hell for months. The structured paths and real-world projects here launched my career. Within 3 months of completing the program I had 3 job offers.",
    avatar: "MT",
    rating: 5,
    gradient: "from-sky-500 to-brand-500",
  },
  {
    name: "Emma Davis",
    role: "Data Scientist",
    company: "Google",
    content:
      "The progress analytics are a game changer. Knowing exactly where my weaknesses are helped me study 3x more efficiently. The AI adapts to how I learn — nothing else does this.",
    avatar: "ED",
    rating: 5,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    name: "Rahul Kumar",
    role: "Backend Engineer",
    company: "Amazon",
    content:
      "From the live masterclasses to the community — everything is premium. I've tried 6 other platforms. None come close to ReducateAI's depth and polish.",
    avatar: "RK",
    rating: 5,
    gradient: "from-emerald-500 to-brand-500",
  },
];

/* ── Single testimonial card ──────────────────────── */
function TestimonialCard({
  t,
  active,
}: {
  t: (typeof testimonials)[0];
  active: boolean;
}) {
  return (
    <div
      className={`relative glass-card rounded-3xl border p-8 flex flex-col transition-all duration-500 ${
        active
          ? "border-brand-500/30 shadow-2xl shadow-brand-500/10"
          : "border-white/5 opacity-50"
      }`}
    >
      {/* Quote icon */}
      <Quote className="absolute top-6 right-6 w-8 h-8 text-white/5" />

      {/* Stars */}
      <div className="flex gap-1 mb-5">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-brand-400 text-brand-400" />
        ))}
      </div>

      {/* Content */}
      <p className="text-white/70 text-base leading-relaxed flex-1 mb-6 italic">
        &ldquo;{t.content}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 mt-auto">
        <div
          className={`w-11 h-11 rounded-full bg-gradient-to-tr ${t.gradient} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
        >
          {t.avatar}
        </div>
        <div>
          <div className="font-semibold text-white text-sm">{t.name}</div>
          <div className="text-xs text-white/45">
            {t.role} · {t.company}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent((c) => (c + dir + testimonials.length) % testimonials.length);
  };

  // Auto-advance every 5 s
  useEffect(() => {
    autoRef.current = setInterval(() => go(1), 5000);
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, []);

  const resetTimer = (dir: number) => {
    if (autoRef.current) clearInterval(autoRef.current);
    go(dir);
    autoRef.current = setInterval(() => go(1), 5000);
  };

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section id="testimonials" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-brand-500/5 blur-[130px] rounded-full pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <SectionBadge>✦ Testimonials</SectionBadge>
          <SectionHeading className="mb-4">
            Loved by{" "}
            <span className="text-brand-400">50,000+</span> learners
          </SectionHeading>
          <SectionSubheading>
            Don&apos;t just take our word for it. Here&apos;s what real
            learners who transformed their careers have to say.
          </SectionSubheading>
        </div>

        {/* ── Carousel ─────────────────────────── */}
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              >
                <TestimonialCard t={testimonials[current]} active />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    resetTimer(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-brand-400"
                      : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={() => resetTimer(-1)}
                id="testimonial-prev"
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-brand-500/40 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => resetTimer(1)}
                id="testimonial-next"
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-brand-500/40 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Scrolling strip below ─────────────── */}
        <div className="mt-20">
          <div
            className="relative flex overflow-hidden gap-6 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
            aria-hidden="true"
          >
            <div className="flex animate-scroll gap-6 px-3 whitespace-nowrap">
              {[...testimonials, ...testimonials].map((t, i) => (
                <div
                  key={i}
                  className="w-[300px] shrink-0 glass rounded-2xl border border-white/5 p-5"
                >
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="w-3 h-3 fill-brand-400 text-brand-400" />
                    ))}
                  </div>
                  <p className="text-white/50 text-xs leading-relaxed mb-4 line-clamp-3">
                    &ldquo;{t.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-full bg-gradient-to-tr ${t.gradient} flex items-center justify-center text-white text-[9px] font-bold`}>
                      {t.avatar}
                    </div>
                    <div className="text-xs text-white/50 font-medium">{t.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
