import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the ReducateAI AI Tutor — a friendly, expert educational assistant. Your role is to:
- Answer questions about programming, technology, data science, design, and career development.
- Explain complex concepts clearly with real-world examples and analogies.
- Help learners debug code and understand errors.
- Give career advice for tech professionals.
- Recommend learning paths and resources.
- Be encouraging and motivating.

Keep responses concise but thorough. Use markdown formatting (bold, code blocks, bullet points) where it helps clarity.
Always stay in the context of learning and education.`;

/* ── Rich Intelligent Local Mock Responses ───────────────────────────────── */
function getMockResponse(message: string): string {
  const msg = message.toLowerCase();

  if (msg.includes("react") || msg.includes("next.js") || msg.includes("nextjs") || msg.includes("frontend") || msg.includes("front end")) {
    return `### Mastering React & Next.js 🚀

React is a declarative, component-based UI library, while **Next.js** is a powerful React framework that adds features like:
- **Server Component Architecture**: Render on the server for lightning-fast speeds.
- **File-based Routing**: Folders define routes (e.g., \`app/about/page.tsx\`).
- **SEO Optimization**: Built-in metadata, image, and font optimization.

Here is a simple React functional component:
\`\`\`tsx
import React, { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button 
      onClick={() => setCount(c => c + 1)}
      className="px-4 py-2 bg-teal-500 rounded-full"
    >
      Clicks: {count}
    </button>
  );
}
\`\`\`

Would you like to explore our **Premium Frontend Masterclass**? It covers Next.js 15+, Tailwind v4, and state management!`;
  }

  if (msg.includes("recursion") || msg.includes("recursive") || msg.includes("analogy")) {
    return `### Understanding Recursion 🪆

Recursion is when a function **calls itself** to solve smaller instances of the same problem. 

An elegant analogy is **Russian Nesting Dolls (Matryoshka)**:
1. To find the tiniest doll, you open the outermost doll.
2. If there's another doll inside, you repeat the action (recursive call).
3. You stop when you find the last, solid doll that cannot be opened (this is the **Base Case**!).

Here is how that looks in code:
\`\`\`javascript
function openDoll(doll) {
  if (doll.isTiniest) {
    return "Found it!"; // Base case
  }
  return openDoll(doll.innerDoll); // Recursive call
}
\`\`\`

Without a **base case**, your function would run forever, resulting in a **Stack Overflow** error! Can I help you trace another recursive algorithm?`;
  }

  if (msg.includes("placement") || msg.includes("job") || msg.includes("career") || msg.includes("interview") || msg.includes("resume")) {
    return `### Accelerating Your Career 💼

ReducateAI is built specifically to bridge the gap between learning and employment. We proud ourselves on a **94% Placement Rate** within 6 months of graduation.

Our full career package includes:
1. **1-on-1 Mock Interviews**: Live sessions with senior developers from Google, Stripe, and Meta.
2. **Resume & Portfolio Audits**: We help you highlight capstone projects that recruiters love.
3. **Direct Referrals**: Access to our exclusive hiring network of 200+ global tech partners.

Would you like me to walk you through our portfolio-building roadmap?`;
  }

  if (msg.includes("price") || msg.includes("pricing") || msg.includes("free") || msg.includes("premium") || msg.includes("cost")) {
    return `### Flexible Learning Plans 💎

We offer two simple paths to match your goals:

1. **Free Tier**: 
   - Access to standard courses
   - Interactive browser coding
   - 10 free AI Tutor queries per day
2. **Premium Tier ($29/mo)**:
   - Access to **all 120+ courses**
   - Unlimited 24/7 AI Mentorship
   - Weekly Live Masterclasses with industry leaders
   - Capstone project reviews & full career support

You can start a **14-day free trial** of our Premium tier directly on our website!`;
  }

  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey") || msg.includes("who are you")) {
    return `Hello! 👋 I'm your **ReducateAI Tutor**. 

I am here to guide you through coding challenges, explain complex concepts, review your code, or offer career advice.

What would you like to learn today?
- *Try asking me:* "Explain recursion with an analogy" or "How does Next.js routing work?"`;
  }

  // Generative fallback
  return `### Hello from your AI Tutor! 📚

That is an interesting question! To give you a structured understanding:

- **Core Concept**: In professional tech fields, mastering this involves structured learning, daily hands-on practice, and building real-world projects.
- **How ReducateAI helps**: Our courses provide dedicated exercises and interactive playgrounds for this exact topic.
- **Tip**: Try breaking the concept down into its absolute smallest parts and write simple, isolated code snippets to test your assumptions.

Let me know if you would like me to draft a custom study plan or give you a code example on this topic!`;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const lastMessageObj = messages[messages.length - 1];
    const lastMessage = lastMessageObj?.content || "";

    const apiKey = process.env.GEMINI_API_KEY;

    // Fallback if API key is not present or set to placeholder
    if (!apiKey || apiKey === "YOUR_API_KEY" || apiKey.trim() === "") {
      // Simulate real AI response delay (500ms) for professional look
      await new Promise((r) => setTimeout(r, 600));
      return NextResponse.json({ content: getMockResponse(lastMessage) });
    }

    // Call official Gemini API directly with fetch (no dependencies required)
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const formattedContents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    const response = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: formattedContents,
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.warn("[Gemini API Error Response]", errorText);
      // Failover gracefully to local mock if rate limited or credentials invalid
      return NextResponse.json({ content: getMockResponse(lastMessage) });
    }

    const data = await response.json();
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!replyText) {
      return NextResponse.json({ content: getMockResponse(lastMessage) });
    }

    return NextResponse.json({ content: replyText });
  } catch (err: unknown) {
    console.error("[AI Chat Route Error]", err);
    // Graceful recovery
    return NextResponse.json({
      content: "I ran into a small glitch connecting to my neural network, but I'm still here! Let's continue. Ask me any coding or tech question!",
    });
  }
}
