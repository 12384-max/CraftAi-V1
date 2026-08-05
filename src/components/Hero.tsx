import React from "react";
import { Sparkles, Zap, Layers, Cpu, Code2 } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-12 pb-8 overflow-hidden text-center">
      {/* Glow Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-purple-600/20 via-indigo-600/15 to-blue-600/20 rounded-full blur-[130px] -z-10 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Floating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-purple-300 text-xs font-semibold mb-6 shadow-xl backdrop-blur-md border border-purple-500/30">
          <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span>CraftAI Studio v2.5 • Powered by Gemini 3.6 Flash</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white">
          Craft Any Website in Seconds <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400">
            With Natural Language AI
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-white/70 text-base sm:text-lg md:text-xl font-normal leading-relaxed mb-8">
          Type your vision. Watch CraftAI generate responsive, production-ready websites with full HTML, CSS, React components, and live interactive device previews.
        </p>

        {/* Highlights Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-white/60 font-medium">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10">
            <Zap className="w-4 h-4 text-purple-400" />
            <span>Sub-Second Generation</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10">
            <Layers className="w-4 h-4 text-blue-400" />
            <span>Responsive Canvas Previews</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10">
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span>Next.js 16 & Tailwind Export</span>
          </div>
        </div>
      </div>
    </section>
  );
};
