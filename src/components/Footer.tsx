import React from "react";
import { Sparkles, Heart } from "lucide-react";
import { ViewMode } from "../types";

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-extrabold text-xl text-white">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center text-white text-sm">
                ✦
              </div>
              <span>Craft<span className="text-purple-400">AI</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              CraftAI is the AI website builder that turns natural language prompts into production-ready web applications, landing pages, and components instantly.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Gemini 3.6 Flash Active</span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate("landing")} className="hover:text-purple-400 transition-colors">
                  AI Website Studio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("pricing")} className="hover:text-purple-400 transition-colors">
                  Pricing Plans
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("docs")} className="hover:text-purple-400 transition-colors">
                  Documentation & Guides
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Features */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Features</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Next.js 16 App Router Export</li>
              <li>Responsive Device Frame Canvas</li>
              <li>AI Refinement Chat Engine</li>
              <li>Tailwind CSS Utility Styling</li>
              <li>One-Click HTML/JSX Download</li>
            </ul>
          </div>

          {/* Column 4: Legal & Community */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">CraftAI Studio</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Built with Google AI Studio & Gemini Models. Empowering developers worldwide.
            </p>
            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-[11px] text-purple-300 font-medium">
              ✦ Fast, accessible, production-ready code guaranteed.
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CraftAI Studio. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with precision & AI technology</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
