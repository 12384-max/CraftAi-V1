import React, { useState } from "react";
import { Check, Sparkles, Zap, ShieldCheck } from "lucide-react";

interface PricingSectionProps {
  onUpgrade?: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onUpgrade }) => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  const plans = [
    {
      name: "Starter",
      price: billingCycle === "yearly" ? "$0" : "$0",
      description: "Perfect for testing ideas and exploring AI website creation.",
      badge: "Free Forever",
      features: [
        "10 AI Generations per month",
        "HTML/CSS Code Export",
        "Desktop & Mobile Responsive Canvas",
        "Standard Gemini AI Model",
        "Community Support",
      ],
      buttonText: "Current Plan",
      highlighted: false,
    },
    {
      name: "Pro Studio",
      price: billingCycle === "yearly" ? "$15" : "$19",
      period: "/ month",
      description: "For developers and creators building production-ready sites.",
      badge: "Most Popular",
      features: [
        "Unlimited AI Generations",
        "Next.js 16 & React JSX Code Export",
        "AI Refinement Chat Drawer",
        "Priority Gemini 3.6 Flash Engine",
        "Custom Theme Tokens & Gradients",
        "ZIP Project Download Bundle",
        "Priority 24/7 Support",
      ],
      buttonText: "Upgrade to Pro",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: billingCycle === "yearly" ? "$39" : "$49",
      period: "/ month",
      description: "Tailored for agencies, scale-ups, and dev teams.",
      badge: "Custom AI Specs",
      features: [
        "Everything in Pro Studio",
        "Unlimited Team Members",
        "Dedicated API Route Proxy",
        "Custom Brand Style Guides",
        "White-label Code Export",
        "SLAs & Dedicated Account Manager",
      ],
      buttonText: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <section className="py-20 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <span>Simple, Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Choose the Perfect Plan for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              Your AI Web Workflow
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            No hidden fees. Switch or cancel your subscription at any time.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                billingCycle === "monthly"
                  ? "bg-purple-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                billingCycle === "yearly"
                  ? "bg-purple-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl p-8 backdrop-blur-xl flex flex-col justify-between transition-all duration-300 ${
                plan.highlighted
                  ? "bg-slate-900/90 border-2 border-purple-500 shadow-2xl shadow-purple-900/30 -translate-y-2"
                  : "bg-slate-900/50 border border-slate-800 hover:border-slate-700"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-[11px] font-bold tracking-wider uppercase shadow-lg">
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  {!plan.highlighted && (
                    <span className="text-[10px] font-semibold uppercase px-2.5 py-1 rounded bg-slate-800 text-slate-400">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                  {plan.period && (
                    <span className="text-slate-400 text-xs">{plan.period}</span>
                  )}
                </div>

                <p className="text-slate-400 text-xs mb-6 leading-relaxed">
                  {plan.description}
                </p>

                <div className="space-y-3 pt-6 border-t border-slate-800 mb-8">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Included Features:
                  </span>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onUpgrade && onUpgrade(plan.name)}
                className={`w-full py-3 rounded-xl font-bold text-xs tracking-wide transition-all ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-500 hover:to-blue-500 shadow-xl shadow-purple-600/30"
                    : "bg-slate-800 hover:bg-slate-700 text-slate-200"
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
