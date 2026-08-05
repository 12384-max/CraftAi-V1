import React, { useState } from "react";
import { Sparkles, Palette, Layout, Wand2, Loader2, ArrowRight } from "lucide-react";
import { THEMES } from "../data/templates";
import { ThemeOption } from "../types";

interface PromptSectionProps {
  onGenerate: (
    prompt: string,
    theme: string,
    framework: string,
    pages: string
  ) => void;
  isGenerating: boolean;
}

const SAMPLE_PROMPTS = [
  {
    icon: "🤖",
    label: "AI SaaS Platform",
    prompt:
      "A modern dark SaaS landing page for an AI analytics startup with glowing metric cards, feature grid, interactive pricing, and CTA hero.",
  },
  {
    icon: "🛍️",
    label: "Cyberpunk Store",
    prompt:
      "A high-contrast luxury dark e-commerce storefront for hypercars with neon specs, interactive configurator, and glassmorphic navbar.",
  },
  {
    icon: "🌿",
    label: "Mindfulness App",
    prompt:
      "A dark emerald wellness website featuring daily habit trackers, audio meditation player, circadian sleep guides, and smooth animations.",
  },
  {
    icon: "💼",
    label: "Tech Portfolio",
    prompt:
      "A sleek developer portfolio with dark theme, tech stack badges, project showcase with live preview links, and contact form.",
  },
  {
    icon: "🍔",
    label: "Gourmet Bistro",
    prompt:
      "An upscale restaurant landing page with interactive menu tabs, online table reservation form, chef specials showcase, and customer reviews.",
  },
];

export const PromptSection: React.FC<PromptSectionProps> = ({
  onGenerate,
  isGenerating,
}) => {
  const [promptText, setPromptText] = useState("");
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0].id);
  const [selectedFramework, setSelectedFramework] = useState("react");
  const [selectedPages, setSelectedPages] = useState("landing");

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!promptText.trim() || isGenerating) return;
    onGenerate(promptText.trim(), selectedTheme, selectedFramework, selectedPages);
  };

  const handleChipClick = (samplePrompt: string) => {
    setPromptText(samplePrompt);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 my-6">
      <div className="relative rounded-3xl glass-card p-6 sm:p-8 shadow-2xl backdrop-blur-2xl border border-white/10">
        {/* Subtle Glowing Edge Accent */}
        <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-purple-600/20 via-indigo-500/10 to-blue-600/20 -z-10 blur-md pointer-events-none"></div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Textarea Container */}
          <div className="relative">
            <textarea
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="Describe the landing page or web app you want to build (e.g., A boutique coffee roastery in Brooklyn with minimal aesthetic, online orders, and roast levels)..."
              rows={4}
              className="w-full bg-white/[0.02] text-white placeholder-white/30 rounded-2xl p-4 sm:p-5 text-base sm:text-lg border border-white/10 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all resize-none shadow-inner"
            />
            {promptText && (
              <button
                type="button"
                onClick={() => setPromptText("")}
                className="absolute top-4 right-4 text-xs text-white/50 hover:text-white glass-pill px-2.5 py-1 rounded-full"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Sample Prompt Chips */}
          <div>
            <div className="flex items-center gap-1.5 text-xs text-white/50 font-medium mb-2.5">
              <Wand2 className="w-3.5 h-3.5 text-purple-400" />
              <span>Or try an instant template prompt:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_PROMPTS.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChipClick(item.prompt)}
                  className="px-3.5 py-1.5 rounded-full glass hover:border-purple-500/50 hover:bg-white/10 text-xs font-medium text-white/80 hover:text-white transition-all flex items-center gap-1.5 border border-white/10"
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Configuration Controls */}
          <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Theme Selection */}
            <div>
              <label className="block text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Palette className="w-3 h-3 text-purple-400" /> Color Theme
              </label>
              <select
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value)}
                className="w-full bg-[#030014]/90 border border-white/10 text-white/90 text-xs rounded-xl p-2.5 focus:border-purple-400 focus:outline-none"
              >
                {THEMES.map((t) => (
                  <option key={t.id} value={t.id} className="bg-[#030014] text-white">
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Framework Selection */}
            <div>
              <label className="block text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Layout className="w-3 h-3 text-blue-400" /> Framework
              </label>
              <select
                value={selectedFramework}
                onChange={(e) => setSelectedFramework(e.target.value)}
                className="w-full bg-[#030014]/90 border border-white/10 text-white/90 text-xs rounded-xl p-2.5 focus:border-purple-400 focus:outline-none"
              >
                <option value="react" className="bg-[#030014] text-white">React 19 + Tailwind CSS</option>
                <option value="nextjs" className="bg-[#030014] text-white">Next.js 16 App Router</option>
                <option value="html" className="bg-[#030014] text-white">Single Page HTML / CSS</option>
              </select>
            </div>

            {/* Page Structure */}
            <div>
              <label className="block text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" /> Page Structure
              </label>
              <select
                value={selectedPages}
                onChange={(e) => setSelectedPages(e.target.value)}
                className="w-full bg-[#030014]/90 border border-white/10 text-white/90 text-xs rounded-xl p-2.5 focus:border-purple-400 focus:outline-none"
              >
                <option value="landing" className="bg-[#030014] text-white">SaaS Landing Page</option>
                <option value="app-dashboard" className="bg-[#030014] text-white">Web App Dashboard</option>
                <option value="multi-page" className="bg-[#030014] text-white">Multi-Page Site (Home, Specs, Pricing)</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={!promptText.trim() || isGenerating}
              className={`w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2.5 transition-all ${
                !promptText.trim() || isGenerating
                  ? "bg-white/5 text-white/30 cursor-not-allowed border border-white/10"
                  : "glow-btn cursor-pointer"
              }`}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-purple-300" />
                  <span>Generating Website...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-purple-300" />
                  <span>Generate Website</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
