"use client";

import { ToastProvider } from "@/components/ui/Toast";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { AIChatbot } from "@/components/home/AIChatbot";
import { type ReactNode } from "react";

/**
 * Client-only providers wrapper.
 * All context providers that need client APIs go here,
 * keeping the root layout/page server-compatible.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          {children}
          <AIChatbot />
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}


