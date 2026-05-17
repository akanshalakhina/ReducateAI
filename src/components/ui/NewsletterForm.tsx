"use client";

import { ArrowRight, Mail } from "lucide-react";

/** Newsletter subscribe form — client component for event handling */
export function NewsletterForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: wire to your mailing list API
    const form = e.currentTarget as HTMLFormElement;
    form.reset();
    alert("Thanks for subscribing! 🎉");
  };

  return (
    <form
      className="flex gap-2 w-full md:w-auto"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="relative flex-1 md:w-64">
        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
        <input
          id="footer-email"
          type="email"
          placeholder="Enter your email"
          required
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-brand-500/40 focus:ring-1 focus:ring-brand-500/20 transition-all"
        />
      </div>
      <button
        type="submit"
        id="footer-subscribe"
        className="px-5 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-medium text-sm flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-brand-500/20"
      >
        Subscribe
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
