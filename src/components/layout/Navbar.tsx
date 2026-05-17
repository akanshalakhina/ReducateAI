"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Sparkles, Sun, Moon, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/home/AuthModal";

/* ── Nav links data ───────────────────────────────── */
const navLinks = [
  { name: "Home",         href: "#" },
  { name: "Features",     href: "#programs" },
  { name: "About",        href: "#about" },
  { name: "Why Us",       href: "#why-us" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "FAQ",          href: "#faq" },
];

/* ── Mobile link animation variants ──────────────── */
const mobileItemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.3, delay: i * 0.06 },
  }),
};

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#");
  
  // Auth modal states
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"login" | "signup">("login");

  const { scrollY } = useScroll();

  /* Track scroll position for sticky style */
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  /* Active section highlight via IntersectionObserver */
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", "")).filter(Boolean);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(`#${id}`); },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const openAuth = (mode: "login" | "signup") => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[hsl(222,47%,4%)]/80 backdrop-blur-2xl border-b border-white/5 shadow-[0_1px_40px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center h-16 md:h-[72px] justify-between gap-4">

          {/* ── Logo ──────────────────────────────── */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-500 to-purple-500 rounded-xl blur-sm opacity-70 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-400 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                R
              </div>
            </div>
            <span className="font-bold text-xl tracking-tight">
              Reducate<span className="text-gradient-brand">AI</span>
            </span>
          </Link>

          {/* ── Desktop Nav ───────────────────────── */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                  activeSection === link.href
                    ? "text-brand-400"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                {link.name}
                {activeSection === link.href && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-brand-500/10 rounded-lg border border-brand-500/20"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* ── Right actions ─────────────────────── */}
          <div className="hidden md:flex items-center gap-3">
            {/* Dark/Light toggle */}
            <button
              onClick={toggleTheme}
              id="theme-toggle"
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-lg glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs select-none">
                    {user.avatar}
                  </div>
                  <span className="text-white/80 text-sm font-medium hidden lg:inline-block max-w-[100px] truncate">
                    {user.name}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-1 text-xs font-semibold text-white/40 hover:text-red-400 hover:border-red-500/20 border border-white/5 bg-white/[0.02] px-3 py-1.5 rounded-lg transition-all"
                >
                  <LogOut className="w-3 h-3" />
                  Log out
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => openAuth("login")}
                  className="text-sm font-medium text-white/60 hover:text-white transition-colors px-2"
                >
                  Log in
                </button>

                <button
                  onClick={() => openAuth("signup")}
                  id="nav-get-started"
                  className="relative group text-sm font-semibold px-5 py-2.5 rounded-full overflow-hidden"
                >
                  {/* Gradient bg */}
                  <span className="absolute inset-0 bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-300 group-hover:scale-105" />
                  {/* Hover shimmer */}
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.15)_50%,transparent_75%)] bg-[length:200%_100%] group-hover:animate-shimmer" />
                  <span className="relative text-white flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Get Started
                  </span>
                </button>
              </>
            )}
          </div>

          {/* ── Mobile hamburger ──────────────────── */}
          <button
            id="mobile-menu-toggle"
            className="md:hidden w-10 h-10 rounded-lg glass border border-white/10 flex items-center justify-center text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ───────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Slide-in drawer */}
            <motion.nav
              key="mobile-nav"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[min(320px,85vw)] bg-[hsl(222,47%,5%)] border-l border-white/5 flex flex-col md:hidden"
              aria-label="Mobile navigation"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-white/5">
                <span className="font-bold text-lg">
                  Reducate<span className="text-brand-400">AI</span>
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/60 hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    custom={i}
                    initial="hidden"
                    animate="visible"
                    variants={mobileItemVariants}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-colors font-medium"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Theme toggle for mobile */}
              <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-white/60 text-sm">Theme</span>
                <button
                  onClick={toggleTheme}
                  className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-white/60"
                >
                  {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>

              {/* Footer actions */}
              <div className="px-4 pb-8 flex flex-col gap-3 border-t border-white/5 pt-6">
                {user ? (
                  <div className="flex flex-col gap-3 items-center">
                    <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl w-full justify-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs select-none">
                        {user.avatar}
                      </div>
                      <span className="text-white/80 text-sm font-medium">
                        {user.name}
                      </span>
                    </div>
                    <button
                      onClick={() => { logout(); setMobileOpen(false); }}
                      className="py-3 text-center rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-all font-medium w-full flex items-center justify-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => openAuth("login")}
                      className="py-3 text-center rounded-xl border border-white/10 text-white/70 hover:text-white hover:border-brand-500/50 transition-all font-medium"
                    >
                      Log in
                    </button>
                    <button
                      onClick={() => openAuth("signup")}
                      className="py-3 text-center rounded-xl bg-gradient-to-r from-brand-500 to-brand-400 text-white font-semibold shadow-lg shadow-brand-500/20"
                    >
                      Get Started Free
                    </button>
                  </>
                )}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Auth Modal popup */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
      />
    </>
  );
}
