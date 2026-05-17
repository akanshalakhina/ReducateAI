"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, AlertCircle, Shield, Mail, Lock, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/Toast";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "login" | "signup";
}

export function AuthModal({ isOpen, onClose, initialMode = "login" }: AuthModalProps) {
  const { login, signup } = useAuth();
  const { showToast } = useToast();
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "login") {
        const res = await login(email, password);
        if (res.ok) {
          showToast("🎉 Welcome back to ReducateAI!", "success");
          onClose();
        } else {
          setError(res.error || "Login failed");
        }
      } else {
        const res = await signup(name, email, password);
        if (res.ok) {
          showToast("🚀 Account successfully created! Welcome aboard.", "success");
          onClose();
        } else {
          setError(res.error || "Signup failed");
        }
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="fixed top-[15%] left-[5%] right-[5%] sm:left-1/2 sm:right-auto sm:w-[420px] sm:-ml-[210px] z-50 rounded-3xl glass-dark border border-white/10 shadow-2xl overflow-hidden shadow-black/90"
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-500 to-brand-400 flex items-center justify-center text-white font-bold text-sm">
                  R
                </div>
                <span className="font-semibold text-white text-sm">
                  {mode === "login" ? "Log in to ReducateAI" : "Join ReducateAI"}
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 flex gap-2 text-red-400 text-xs leading-relaxed">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {mode === "signup" && (
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Johnson"
                      className="w-full bg-white/5 border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-brand-500/40 focus:ring-1 focus:ring-brand-500/10 transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full bg-white/5 border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-brand-500/40 focus:ring-1 focus:ring-brand-500/10 transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    id="auth-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-brand-500/40 focus:ring-1 focus:ring-brand-500/10 transition-all"
                  />
                </div>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all relative overflow-hidden disabled:opacity-75"
                style={{
                  background: "linear-gradient(135deg, #14b8a6, #a855f7)",
                  boxShadow: "0 4px 20px rgba(20,184,166,0.25)",
                }}
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {mode === "login" ? "Sign In" : "Create Account"}
                    <Sparkles className="w-4 h-4" />
                  </>
                )}
              </motion.button>

              {/* Mode Toggle Footer */}
              <div className="pt-4 border-t border-white/5 text-center text-xs text-white/40">
                {mode === "login" ? (
                  <p>
                    Don&apos;t have an account?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setMode("signup");
                        setError(null);
                      }}
                      className="text-brand-400 hover:text-brand-300 font-semibold transition-colors ml-1"
                    >
                      Sign up free
                    </button>
                  </p>
                ) : (
                  <p>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setMode("login");
                        setError(null);
                      }}
                      className="text-brand-400 hover:text-brand-300 font-semibold transition-colors ml-1"
                    >
                      Sign in here
                    </button>
                  </p>
                )}
              </div>
            </form>

            {/* Modal Info Footer */}
            <div className="bg-white/[0.01] px-6 py-4 border-t border-white/5 text-[10px] text-white/30 flex justify-center gap-4">
              <span className="flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" /> Secure authentication
              </span>
              <span>·</span>
              <span>100% free learning tier</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
