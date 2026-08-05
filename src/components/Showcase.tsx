import React from "react";
import { Sparkles, Eye, ArrowRight, LayoutGrid } from "lucide-react";
import { TEMPLATES } from "../data/templates";
import { TemplateItem } from "../types";

interface ShowcaseProps {
  onSelectTemplate: (template: TemplateItem) => void;
}

export const Showcase: React.FC<ShowcaseProps> = ({ onSelectTemplate }) => {
  return (
    <section className="py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
              <LayoutGrid className="w-3.5 h-3.5 text-purple-400" />
              <span>Showcase Gallery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Pre-Built CraftAI Websites
            </h2>
            <p className="text-white/60 text-sm sm:text-base mt-2">
              Explore high-converting landing pages and web apps created with CraftAI prompts.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              className="group rounded-3xl glass-card border border-white/10 hover:border-purple-500/40 transition-all duration-300 overflow-hidden flex flex-col shadow-2xl hover:-translate-y-1"
            >
              {/* Card Preview Header */}
              <div className="h-48 bg-white/[0.02] p-4 border-b border-white/10 relative overflow-hidden flex flex-col justify-between">
                <div className="flex justify-between items-center z-10">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full glass-pill text-purple-300 border border-purple-500/30">
                    {tpl.badge}
                  </span>
                  <span className="text-[11px] font-medium text-white/60 glass-pill px-3 py-1 rounded-full">
                    {tpl.category}
                  </span>
                </div>

                {/* Simulated Wireframe Visual */}
                <div className="p-3.5 glass rounded-2xl border border-white/10 text-left font-sans shadow-lg transform group-hover:scale-[1.02] transition-transform">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="w-2 h-2 rounded-full bg-red-500/80"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500/80"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500/80"></div>
                  </div>
                  <div className="text-xs font-bold text-white truncate">{tpl.title}</div>
                  <div className="text-[10px] text-white/50 truncate mt-0.5">{tpl.description}</div>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors mb-2">
                    {tpl.title}
                  </h3>
                  <p className="text-white/50 text-xs leading-relaxed mb-6">
                    {tpl.description}
                  </p>
                </div>

                <button
                  onClick={() => onSelectTemplate(tpl)}
                  className="w-full py-2.5 px-4 rounded-xl glass hover:bg-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all border border-white/10 hover:border-purple-400/50"
                >
                  <Eye className="w-4 h-4 text-purple-400" />
                  <span>Inspect & Customize</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
