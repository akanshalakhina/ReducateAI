import Link from "next/link";
import { Heart } from "lucide-react";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

/* ── Social icon SVGs ─────────────────────────────── */
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const footerLinks = {
  Platform:  ["Programs", "Pricing", "Enterprise", "Roadmap"],
  Company:   ["About Us", "Careers", "Blog", "Press"],
  Resources: ["Documentation", "Community", "Changelog", "Status"],
  Legal:     ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[hsl(222,47%,3%)] border-t border-white/5 pt-20 pb-10">
      {/* Decorative glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[300px] bg-brand-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* ── Top row ────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-500 to-purple-500 rounded-xl blur-sm opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-400 flex items-center justify-center text-white font-bold text-lg">
                  R
                </div>
              </div>
              <span className="font-bold text-xl tracking-tight">
                Reducate<span className="text-brand-400">AI</span>
              </span>
            </Link>

            <p className="text-white/45 text-sm leading-relaxed mb-6 max-w-xs">
              Empowering the next generation of tech leaders through AI-driven,
              personalised learning experiences. Built for ambitious learners.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: <TwitterIcon />, label: "Twitter", href: "#" },
                { icon: <LinkedinIcon />, label: "LinkedIn", href: "#" },
                { icon: <GithubIcon />, label: "GitHub", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg glass border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:border-brand-500/30 hover:bg-brand-500/10 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white text-sm font-semibold mb-5 tracking-wide">
                {heading}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-white/40 text-sm hover:text-brand-400 transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Newsletter ─────────────────────────── */}
        <div className="glass-card rounded-2xl border border-white/6 p-6 md:p-8 mb-12 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1">
            <h4 className="font-semibold text-white mb-1">Stay in the loop</h4>
            <p className="text-white/45 text-sm">
              Weekly tech insights, learning tips, and platform updates.
            </p>
          </div>
          <NewsletterForm />
        </div>

        {/* ── Bottom bar ─────────────────────────── */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5">
          <p className="text-white/30 text-xs">
            © {year} ReducateAI Inc. All rights reserved.
          </p>
          <p className="text-white/25 text-xs flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for curious minds
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">
              Terms
            </Link>
            <Link href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
