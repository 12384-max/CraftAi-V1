import React from "react";
import { Sparkles, Smartphone, Code2, Layers, ShieldCheck, Zap, Download, Compass } from "lucide-react";

export const FeatureCards: React.FC = () => {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-purple-400" />,
      title: "Sub-Second AI Generation",
      description:
        "Transform natural language prompts into complete, semantic HTML/CSS and React components in seconds powered by Gemini 3.6 Flash.",
      badge: "Gemini 3.6 Flash",
      borderColor: "hover:border-purple-500/50",
      glowColor: "group-hover:shadow-purple-500/20",
      iconBg: "bg-purple-500/10",
    },
    {
      icon: <Smartphone className="w-6 h-6 text-blue-400" />,
      title: "Responsive Canvas Preview",
      description:
        "Test your generated website across Desktop (1440px), Tablet (768px), and Mobile (375px) viewports with real-time responsive rendering.",
      badge: "Multi-Frame",
      borderColor: "hover:border-blue-500/50",
      glowColor: "group-hover:shadow-blue-500/20",
      iconBg: "bg-blue-500/10",
    },
    {
      icon: <Code2 className="w-6 h-6 text-cyan-400" />,
      title: "Clean React & Tailwind Code",
      description:
        "Get clean, production-ready code with Tailwind CSS utility classes, structured JSX, and optional Next.js 16 App Router compatibility.",
      badge: "Next.js 16",
      borderColor: "hover:border-cyan-500/50",
      glowColor: "group-hover:shadow-cyan-500/20",
      iconBg: "bg-cyan-500/10",
    },
    {
      icon: <Download className="w-6 h-6 text-indigo-400" />,
      title: "One-Click Export Bundle",
      description:
        "Download your website as a ready-to-run ZIP bundle, static HTML package, or copy React JSX directly to your codebase.",
      badge: "Zero Lock-in",
      borderColor: "hover:border-indigo-500/50",
      glowColor: "group-hover:shadow-indigo-500/20",
      iconBg: "bg-indigo-500/10",
    },
    {
      icon: <Compass className="w-6 h-6 text-emerald-400" />,
      title: "AI Refinement Chat",
      description:
        "Tweak elements on the fly. Prompt the AI to add testimonials, change color themes, build contact forms, or reorganize layout sections.",
      badge: "Interactive",
      borderColor: "hover:border-emerald-500/50",
      glowColor: "group-hover:shadow-emerald-500/20",
      iconBg: "bg-emerald-500/10",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-fuchsia-400" />,
      title: "Production Ready & WCAG Safe",
      description:
        "Every generated site follows semantic HTML5 guidelines, optimal accessibility standards, and high performance Core Web Vitals.",
      badge: "Enterprise Grade",
      borderColor: "hover:border-fuchsia-500/50",
      glowColor: "group-hover:shadow-fuchsia-500/20",
      iconBg: "bg-fuchsia-500/10",
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill border border-blue-500/30 text-blue-300 text-xs font-semibold mb-4">
            ✦ Built for Developers & Creators
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Everything You Need to Build <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400">
              Websites at Modern AI Speed
            </span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg">
            Say goodbye to spending hours on boilerplate setup. CraftAI delivers full-stack quality from prompt to production.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => (
            <div
              key={idx}
              className={`group relative rounded-2xl glass-card border border-white/10 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 ${item.borderColor} ${item.glowColor} hover:shadow-2xl hover:-translate-y-1`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`w-12 h-12 rounded-2xl ${item.iconBg} border border-white/10 flex items-center justify-center`}>
                  {item.icon}
                </div>
                <span className="text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full glass-pill border border-white/10 text-white/70">
                  {item.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-purple-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-white/50 text-xs sm:text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
