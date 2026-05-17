"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, Trash2, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const quickPrompts = [
  { text: "Explain recursion 🪆", query: "Explain recursion with an analogy" },
  { text: "Next.js routing 🚀", query: "How does Next.js file routing work?" },
  { text: "94% Placement 💼", query: "Tell me more about your job placement support" },
  { text: "Pricing options 💎", query: "What is the difference between Free and Premium plans?" },
];

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! 👋 I'm your **ReducateAI Tutor**. Ask me anything about programming, next.js, recursion, or tech careers!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMessage: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const chatHistory = [...messages, userMessage].map((m) => ({
        role: m.role === "user" ? "user" : "model",
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatHistory }),
      });

      if (!res.ok) throw new Error("Failed to get response");
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.content || "I couldn't process that. Try again." },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I ran into a connection issue. Please try again in a few moments!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Chat cleared! What would you like to explore next? 📚",
      },
    ]);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        id="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-shadow"
        style={{
          background: "linear-gradient(135deg, #14b8a6, #a855f7)",
          boxShadow: "0 8px 32px rgba(20, 184, 166, 0.4)",
        }}
        aria-label="Toggle AI Tutor Chat"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -45, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageSquare className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-teal-400 rounded-full border-2 border-[hsl(222,47%,4%)] animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed bottom-24 right-6 z-40 w-[90%] sm:w-[400px] h-[550px] rounded-3xl glass-dark border border-white/10 flex flex-col overflow-hidden shadow-2xl shadow-black/80"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/6 flex items-center justify-between bg-white/[0.01]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-400 flex items-center justify-center text-white shadow-md">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm flex items-center gap-1.5">
                    AI Tutor
                    <span className="inline-flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                    </span>
                  </div>
                  <div className="text-[10px] text-brand-400">Always online & ready</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={clearChat}
                  title="Clear chat"
                  className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/40 hover:text-white/80 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-white/40 hover:text-white/80 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-thin">
              {messages.map((m, idx) => {
                const isAI = m.role === "assistant";
                return (
                  <div
                    key={idx}
                    className={`flex gap-3 max-w-[85%] ${
                      isAI ? "self-start" : "self-end ml-auto flex-row-reverse"
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-semibold ${
                        isAI
                          ? "bg-gradient-to-tr from-brand-500 to-brand-300 text-white"
                          : "bg-white/10 text-white/80"
                      }`}
                    >
                      {isAI ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>

                    {/* Bubble */}
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        isAI
                          ? "glass border border-white/6 rounded-tl-sm text-white/80"
                          : "bg-gradient-to-br from-brand-500/20 to-brand-600/10 border border-brand-500/25 rounded-tr-sm text-white"
                      }`}
                    >
                      {/* Very simple markdown parser for bold, lists and headers */}
                      <div className="space-y-2">
                        {m.content.split("\n").map((line, lIdx) => {
                          if (line.startsWith("### ")) {
                            return <h4 key={lIdx} className="font-bold text-white mt-2 mb-1">{line.replace("### ", "")}</h4>;
                          }
                          if (line.startsWith("- ")) {
                            return (
                              <li key={lIdx} className="list-disc list-inside ml-2 text-white/70">
                                {line.replace("- ", "")}
                              </li>
                            );
                          }
                          // Handle **bold**
                          const parts = line.split(/\*\*(.*?)\*\*/g);
                          return (
                            <p key={lIdx}>
                              {parts.map((part, pIdx) =>
                                pIdx % 2 === 1 ? <strong key={pIdx} className="text-white font-semibold">{part}</strong> : part
                              )}
                            </p>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Typing indicator */}
              {loading && (
                <div className="flex gap-3 max-w-[85%] self-start">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-500 to-brand-300 flex items-center justify-center text-white flex-shrink-0">
                    <Bot className="w-3.5 h-3.5 animate-pulse" />
                  </div>
                  <div className="glass border border-white/6 rounded-2xl rounded-tl-sm px-4 py-3 text-white/40 text-xs flex items-center gap-1.5">
                    <span>AI Tutor is typing</span>
                    <span className="flex gap-0.5">
                      <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts Container */}
            {messages.length === 1 && (
              <div className="px-5 py-3 border-t border-white/5 bg-white/[0.01]">
                <div className="text-[10px] text-white/40 mb-2 uppercase tracking-wider font-semibold">Suggested Questions</div>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(p.query)}
                      className="px-3 py-1.5 text-xs rounded-full glass border border-white/8 text-white/70 hover:text-white hover:border-brand-500/35 transition-all text-left"
                    >
                      {p.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="px-5 py-4 border-t border-white/6 flex gap-2 items-center bg-white/[0.01]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your AI tutor..."
                disabled={loading}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-brand-500/40 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="w-11 h-11 rounded-xl bg-brand-500 text-white flex items-center justify-center hover:bg-brand-400 transition-colors disabled:opacity-40 disabled:hover:bg-brand-500 shadow-md"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
