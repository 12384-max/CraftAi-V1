import React, { useState } from "react";
import { BookOpen, Terminal, Sparkles, Code2, Layers, CheckCircle } from "lucide-react";

export const DocsSection: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState<"quickstart" | "prompting" | "nextjs" | "export">("quickstart");

  return (
    <section className="py-16 bg-slate-950 text-white min-h-[calc(100vh-4rem)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10 border-b border-slate-800 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            <span>Documentation & Guides</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            CraftAI Documentation
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Learn how to write effective prompts, edit generated code, and export clean Next.js 16 projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="space-y-1">
            <button
              onClick={() => setActiveDoc("quickstart")}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeDoc === "quickstart"
                  ? "bg-purple-600/20 text-purple-300 border border-purple-500/40"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Terminal className="w-4 h-4 text-purple-400" />
              <span>Quick Start</span>
            </button>
            <button
              onClick={() => setActiveDoc("prompting")}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeDoc === "prompting"
                  ? "bg-purple-600/20 text-purple-300 border border-purple-500/40"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Prompting Guide</span>
            </button>
            <button
              onClick={() => setActiveDoc("nextjs")}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeDoc === "nextjs"
                  ? "bg-purple-600/20 text-purple-300 border border-purple-500/40"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Code2 className="w-4 h-4 text-cyan-400" />
              <span>Next.js 16 Export</span>
            </button>
            <button
              onClick={() => setActiveDoc("export")}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                activeDoc === "export"
                  ? "bg-purple-600/20 text-purple-300 border border-purple-500/40"
                  : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>Deployment & Production</span>
            </button>
          </div>

          {/* Doc Content Panel */}
          <div className="md:col-span-3 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-xl">
            {activeDoc === "quickstart" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Getting Started with CraftAI</h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  CraftAI turns descriptions into functional web interfaces instantly. It combines Gemini 3.6 Flash reasoning with Tailwind CSS to generate responsive component layouts.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">1</span>
                    <div>
                      <h3 className="text-sm font-bold text-white">Enter Your Prompt</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Describe the layout, purpose, features, and vibe of the website in the main prompt area.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">2</span>
                    <div>
                      <h3 className="text-sm font-bold text-white">Inspect in Responsive Studio</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Switch between Desktop, Tablet, and Mobile viewports. Test real button hovers and layout responsiveness.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-cyan-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">3</span>
                    <div>
                      <h3 className="text-sm font-bold text-white">Refine & Export Code</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Use the Refine AI drawer to instruct Gemini on changes, or click Export Code to download clean React/Next.js files.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeDoc === "prompting" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Prompt Engineering Guide</h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  To get optimal output from CraftAI, specify the following details in your prompt:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                    <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2">Include Specific Sections</h3>
                    <p className="text-xs text-slate-400">
                      E.g., "Include a hero headline with gradient text, 3 feature cards, customer metrics, testimonial grid, and a dark contact form."
                    </p>
                  </div>

                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                    <h3 className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">Define Visual Aesthetics</h3>
                    <p className="text-xs text-slate-400">
                      E.g., "Dark mode with neon blue accents, glassmorphic cards, subtle grid patterns, and rounded pill buttons."
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeDoc === "nextjs" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Next.js 16 App Router Compatibility</h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  CraftAI exports clean React components directly compatible with Next.js 16 (`app/layout.tsx` and `app/page.tsx`).
                </p>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-purple-300 overflow-x-auto">
                  <pre>{`// app/layout.tsx
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}`}</pre>
                </div>
              </div>
            )}

            {activeDoc === "export" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white">Deployment & Production</h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Generated code can be hosted directly on Cloud Run, Vercel, Netlify, or static web servers without any external runtime dependencies.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Includes Tailwind CDN or postCSS utility compiler</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Zero API secrets exposed to client browsers</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
