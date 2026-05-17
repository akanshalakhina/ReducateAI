"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

export function CTA() {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; name?: string }>({});

  /* ── Form validation ──────────────────── */
  const validate = () => {
    const errs: typeof errors = {};
    if (!name.trim()) errs.name = "Name is required.";
    if (!email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please enter a valid email address.";
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setEmail("");
    setName("");
    showToast(
      "🎉 You're on the list! We'll reach out within 24 hours.",
      "success"
    );
  };

  return (
    <section id="get-started" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[hsl(222,47%,3%)]" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

      {/* Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brand-500/8 blur-[130px] pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-4xl mx-auto rounded-[3rem] overflow-hidden"
        >
          {/* Card background with gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-900/60 via-[hsl(222,47%,8%)] to-purple-900/40" />
          <div className="absolute inset-px rounded-[calc(3rem-1px)] bg-gradient-to-br from-white/[0.04] to-transparent" />

          {/* Decorative rings */}
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border border-brand-500/10" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full border border-purple-500/10" />

          {/* Inner glow blobs */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-brand-500/15 blur-[80px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-purple-500/15 blur-[80px] rounded-full" />

          <div className="relative z-10 px-8 py-14 md:px-16 md:py-20">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left: copy */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/25 text-brand-300 text-xs font-semibold mb-6">
                  <Sparkles className="w-3.5 h-3.5" />
                  Limited spots available
                </div>

                <h2
                  className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-4"
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  Ready to transform
                  <br />
                  <span
                    className="text-gradient animate-gradient"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, #2dd4bf, #14b8a6, #a855f7)",
                    }}
                  >
                    your future?
                  </span>
                </h2>
                <p className="text-white/60 text-lg mb-8 leading-relaxed">
                  Join 50,000+ learners accelerating their careers with
                  ReducateAI. Start your journey today — it&apos;s free.
                </p>

                <ul className="space-y-3">
                  {[
                    "No credit card required",
                    "14-day free trial on premium",
                    "Cancel anytime",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white/60 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-brand-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: form */}
              <div className="glass-dark rounded-2xl border border-white/8 p-6 shadow-2xl">
                <h3 className="font-semibold text-white mb-5 text-lg">
                  Create your free account
                </h3>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="cta-name" className="block text-sm text-white/60 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="cta-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Alex Johnson"
                      className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder:text-white/25 focus:outline-none focus:ring-2 transition-all text-sm ${
                        errors.name
                          ? "border-red-500/50 focus:ring-red-500/20"
                          : "border-white/10 focus:ring-brand-500/30 focus:border-brand-500/50"
                      }`}
                    />
                    {errors.name && (
                      <p className="flex items-center gap-1 mt-1.5 text-red-400 text-xs">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="cta-email" className="block text-sm text-white/60 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="cta-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="alex@company.com"
                      className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder:text-white/25 focus:outline-none focus:ring-2 transition-all text-sm ${
                        errors.email
                          ? "border-red-500/50 focus:ring-red-500/20"
                          : "border-white/10 focus:ring-brand-500/30 focus:border-brand-500/50"
                      }`}
                    />
                    {errors.email && (
                      <p className="flex items-center gap-1 mt-1.5 text-red-400 text-xs">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    id="cta-submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.02 }}
                    whileTap={{ scale: loading ? 1 : 0.98 }}
                    className="w-full py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all relative overflow-hidden disabled:opacity-70"
                    style={{
                      background: "linear-gradient(135deg, #14b8a6, #0d9488)",
                      boxShadow: "0 4px 30px rgba(20,184,166,0.3)",
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Enrolling…
                      </>
                    ) : (
                      <>
                        Start Learning Free
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>
                </form>

                <p className="text-white/30 text-xs text-center mt-4">
                  By signing up, you agree to our Terms & Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
