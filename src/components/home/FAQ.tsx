"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { SectionBadge, SectionHeading, SectionSubheading } from "@/components/ui/SectionHeader";

const faqs = [
  {
    q: "Is ReducateAI suitable for complete beginners?",
    a: "Absolutely. ReducateAI is designed for all levels — from complete beginners to experienced professionals looking to upskill. Our AI adapts the difficulty and pace to your individual learning speed.",
  },
  {
    q: "How does the AI mentorship actually work?",
    a: "Our AI mentor is trained on thousands of hours of top educational content, real-world code reviews, and expert knowledge. It responds in seconds, explains concepts in multiple ways, and tracks your progress to give increasingly personalized guidance.",
  },
  {
    q: "What's the difference between free and premium plans?",
    a: "The free plan gives you access to introductory courses, community forums, and limited AI mentor queries. Premium unlocks all courses, unlimited AI tutoring, live masterclasses, capstone projects, and career placement support.",
  },
  {
    q: "Do I get a certificate upon completion?",
    a: "Yes! Every course comes with a verifiable completion certificate. Our advanced programs include industry-recognized credentials that you can share on LinkedIn and your resume.",
  },
  {
    q: "How does the 94% placement rate work?",
    a: "We partner with 200+ tech companies for direct hiring. Our Career Services team reviews your resume, conducts mock interviews, and connects you with relevant openings. The 94% refers to learners who completed a full career-track program and actively engaged with placement services.",
  },
  {
    q: "Can I learn at my own pace?",
    a: "Yes. All course content is on-demand. Live masterclasses are recorded for later viewing. You can pause, resume, and revisit any material at any time.",
  },
  {
    q: "What technologies and domains do you cover?",
    a: "We cover Web Development (React, Next.js, Node.js), Mobile (React Native), AI/ML (Python, TensorFlow), Data Science, Cloud (AWS, GCP), System Design, DevOps, and UX/UI Design — with new programs added quarterly.",
  },
];

function FAQItem({
  q,
  a,
  isOpen,
  onToggle,
  index,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        isOpen
          ? "border-brand-500/30 bg-brand-500/5"
          : "border-white/6 bg-white/[0.02] hover:border-white/10"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={isOpen}
        id={`faq-${index}`}
      >
        <span
          className={`font-medium text-base transition-colors ${
            isOpen ? "text-white" : "text-white/75"
          }`}
        >
          {q}
        </span>
        <span
          className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen
              ? "bg-brand-500/20 text-brand-400 rotate-0"
              : "bg-white/5 text-white/40"
          }`}
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <p
              className="px-6 pb-5 text-white/55 text-sm leading-relaxed"
              role="region"
              aria-labelledby={`faq-${index}`}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) =>
    setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-brand-500/4 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <SectionBadge>✦ FAQ</SectionBadge>
          <SectionHeading className="mb-4">
            Frequently asked{" "}
            <span className="text-brand-400">questions</span>
          </SectionHeading>
          <SectionSubheading>
            Everything you need to know before starting your journey.
            Can&apos;t find an answer? Chat with our AI support instantly.
          </SectionSubheading>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
              index={i}
            />
          ))}
        </div>

        {/* Contact nudge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-white/40 text-sm">
            Still have questions?{" "}
            <a
              href="mailto:hello@reducateai.com"
              className="text-brand-400 hover:text-brand-300 transition-colors font-medium"
            >
              hello@reducateai.com
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
