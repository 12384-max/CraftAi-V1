import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Helper for Gemini AI instance
  const getAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "CraftAI Engine" });
  });

  // AI Website Generation Endpoint
  app.post("/api/generate", async (req, res) => {
    try {
      const { prompt, theme = "cyber-purple", framework = "react", pages = "landing", style = "modern-dark" } = req.body;

      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const ai = getAI();

      let generatedCode = "";
      let title = "Generated Website";
      let summary = "";

      if (ai) {
        try {
          const systemInstruction = `You are CraftAI, a world-class principal frontend engineer and UI/UX designer.
Your goal is to generate complete, stunning, production-ready, highly responsive HTML/Tailwind web code based on user prompts.

Requirements:
1. Always output complete, fully functional HTML code wrapped in <!DOCTYPE html> <html> ... </html> with Tailwind CSS included via CDN (<script src="https://cdn.tailwindcss.com"></script>).
2. Use modern, highly visually appealing styling: smooth gradients, dark mode aesthetics (or theme matching user preference), polished typography, glowing accents, rounded cards, icons, clean spacing, and interactive hover effects.
3. Include realistic content, headlines, features, CTA buttons, forms, and mock data tailored specifically to the prompt.
4. Do NOT use markdown backticks inside the raw HTML output if returning JSON, OR return JSON with keys: "title", "summary", "htmlCode", "reactCode".
5. Provide high quality, WCAG accessible, responsive layouts (mobile, tablet, desktop).`;

          const userPrompt = `Build a complete, professional ${style} website for: "${prompt}".
Theme style: ${theme}.
Page type: ${pages}.
Target framework preview: ${framework}.

Return JSON in this format:
{
  "title": "Short Title for Website",
  "summary": "1-2 sentence description of generated site features",
  "htmlCode": "<!DOCTYPE html><html>...full HTML/Tailwind code...</html>",
  "reactCode": "export default function Website() { ...React JSX with Tailwind... }"
}`;

          const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: userPrompt,
            config: {
              systemInstruction,
              responseMimeType: "application/json",
            },
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            title = parsed.title || title;
            summary = parsed.summary || summary;
            generatedCode = parsed.htmlCode || parsed.reactCode || "";
          }
        } catch (geminiError) {
          console.error("Gemini generation error, falling back to template engine:", geminiError);
        }
      }

      // Fallback or secondary enhancement if AI didn't run or returned empty
      if (!generatedCode) {
        title = prompt.length > 25 ? prompt.slice(0, 25) + "..." : prompt;
        summary = `Custom ${theme} website tailored for: ${prompt}`;
        generatedCode = generateFallbackTemplate(prompt, theme, style);
      }

      return res.json({
        success: true,
        title,
        summary,
        code: generatedCode,
        framework,
        theme,
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      console.error("Server generate error:", error);
      res.status(500).json({ error: error.message || "Failed to generate website" });
    }
  });

  // AI Code Refinement / Edit Endpoint
  app.post("/api/refine", async (req, res) => {
    try {
      const { currentCode, instruction, elementId } = req.body;

      if (!instruction) {
        return res.status(400).json({ error: "Instruction is required" });
      }

      const ai = getAI();
      let updatedCode = currentCode;

      if (ai && currentCode) {
        try {
          const systemInstruction = `You are an AI Web Code Refinement Assistant.
Modify the provided HTML/Tailwind code according to the instruction.
Maintain dark theme elegance, responsive Tailwind utility classes, and functional JS scripts.
Return JSON: { "code": "...updated full HTML..." }`;

          const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: `Current Code:\n${currentCode.slice(0, 8000)}\n\nInstruction: "${instruction}" ${elementId ? `Target Element ID: ${elementId}` : ""}`,
            config: {
              systemInstruction,
              responseMimeType: "application/json",
            },
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            updatedCode = parsed.code || currentCode;
          }
        } catch (err) {
          console.error("Refine API error:", err);
        }
      }

      res.json({ success: true, code: updatedCode });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to refine code" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CraftAI Server listening on http://0.0.0.0:${PORT}`);
  });
}

// Fallback high quality website template generator
function generateFallbackTemplate(prompt: string, theme: string, style: string): string {
  const isLight = theme === "slate-light" || theme === "clean-white";
  const bgClass = isLight ? "bg-slate-50 text-slate-900" : "bg-slate-950 text-slate-100";
  const cardBg = isLight ? "bg-white/80 border-slate-200" : "bg-slate-900/70 border-slate-800";

  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${prompt}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; }
    .glow-purple { box-shadow: 0 0 50px -10px rgba(168, 85, 247, 0.3); }
    .glow-blue { box-shadow: 0 0 50px -10px rgba(59, 130, 246, 0.3); }
    .gradient-text {
      background: linear-gradient(135deg, #c084fc 0%, #60a5fa 50%, #38bdf8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  </style>
</head>
<body class="${bgClass} min-h-screen selection:bg-purple-500 selection:text-white">
  <!-- Header / Navigation -->
  <header class="sticky top-0 z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800/80">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/20">
          ✦
        </div>
        <span class="font-bold text-lg tracking-tight text-white">${prompt.slice(0, 18) || "Brand"}</span>
      </div>
      <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
        <a href="#features" class="hover:text-purple-400 transition-colors">Features</a>
        <a href="#solutions" class="hover:text-purple-400 transition-colors">Solutions</a>
        <a href="#pricing" class="hover:text-purple-400 transition-colors">Pricing</a>
        <a href="#about" class="hover:text-purple-400 transition-colors">About</a>
      </nav>
      <div class="flex items-center gap-4">
        <button class="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors">Sign In</button>
        <button class="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg shadow-lg shadow-purple-600/25 transition-all transform hover:-translate-y-0.5">
          Get Started
        </button>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="relative py-24 md:py-32 overflow-hidden">
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-purple-600/20 to-blue-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

    <div class="max-w-5xl mx-auto px-6 text-center">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold mb-8">
        <span class="w-2 h-2 rounded-full bg-purple-400 animate-ping"></span>
        Next-Generation Web Platform
      </div>

      <h1 class="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
        Intelligent Solutions for <br/>
        <span class="gradient-text">${prompt}</span>
      </h1>

      <p class="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 font-normal leading-relaxed mb-10">
        Empowering modern teams with high-speed performance, automated insights, and seamless digital experience designed for tomorrow.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button class="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:opacity-90 shadow-xl shadow-purple-600/30 transition-all transform hover:-translate-y-0.5">
          Start Free Trial
        </button>
        <button class="w-full sm:w-auto px-8 py-4 rounded-xl font-medium text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-all">
          Explore Interactive Demo
        </button>
      </div>

      <!-- Hero Dashboard Preview Mock -->
      <div class="mt-16 relative rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 backdrop-blur-xl shadow-2xl glow-purple">
        <div class="flex items-center gap-2 mb-4 px-2">
          <div class="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div class="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div class="w-3 h-3 rounded-full bg-green-500/80"></div>
          <span class="ml-auto text-xs text-slate-500 font-mono">https://app.${prompt.toLowerCase().replace(/[^a-z]/g, "")}.io</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div class="p-6 rounded-xl bg-slate-950/80 border border-slate-800">
            <div class="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Total Active Users</div>
            <div class="text-3xl font-extrabold text-white mb-2">124,890</div>
            <div class="text-emerald-400 text-xs font-medium flex items-center gap-1">
              ↑ +18.4% this month
            </div>
          </div>
          <div class="p-6 rounded-xl bg-slate-950/80 border border-slate-800">
            <div class="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Conversion Rate</div>
            <div class="text-3xl font-extrabold text-white mb-2">4.82%</div>
            <div class="text-purple-400 text-xs font-medium flex items-center gap-1">
              ✦ AI Optimized
            </div>
          </div>
          <div class="p-6 rounded-xl bg-slate-950/80 border border-slate-800">
            <div class="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">System Uptime</div>
            <div class="text-3xl font-extrabold text-white mb-2">99.99%</div>
            <div class="text-blue-400 text-xs font-medium flex items-center gap-1">
              ⚡ Ultra Fast Edge
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Feature Grid Section -->
  <section id="features" class="py-24 bg-slate-950/50 border-t border-slate-900">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">Engineered for Excellence</h2>
        <p class="text-slate-400 text-lg">Everything you need to scale your operations with zero friction.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="${cardBg} p-8 rounded-2xl border backdrop-blur-sm hover:border-purple-500/50 transition-all group">
          <div class="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
            ⚡
          </div>
          <h3 class="text-xl font-bold text-white mb-3">Instant Execution</h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            Blazing fast load times powered by global edge servers and intelligent asset pre-fetching.
          </p>
        </div>

        <div class="${cardBg} p-8 rounded-2xl border backdrop-blur-sm hover:border-blue-500/50 transition-all group">
          <div class="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
            🛡️
          </div>
          <h3 class="text-xl font-bold text-white mb-3">Enterprise Security</h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            Bank-grade encryption, automated compliance monitoring, and role-based access permissions.
          </p>
        </div>

        <div class="${cardBg} p-8 rounded-2xl border backdrop-blur-sm hover:border-indigo-500/50 transition-all group">
          <div class="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
            📊
          </div>
          <h3 class="text-xl font-bold text-white mb-3">Smart Analytics</h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            Real-time telemetry, predictive customer insights, and customizable conversion dashboards.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="py-12 border-t border-slate-800/80 bg-slate-950 text-slate-400 text-sm">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="flex items-center gap-3">
        <div class="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
          ✦
        </div>
        <span class="text-white font-semibold">${prompt.slice(0, 18) || "Brand"}</span>
      </div>
      <p>© ${new Date().getFullYear()} ${prompt}. All rights reserved. Crafted with CraftAI.</p>
    </div>
  </footer>
</body>
</html>`;
}

startServer();
