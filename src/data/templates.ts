import { TemplateItem, ThemeOption } from "../types";

export const THEMES: ThemeOption[] = [
  {
    id: "cyber-purple",
    name: "Cyber Purple & Blue",
    primaryGradient: "from-purple-600 via-indigo-600 to-blue-600",
    badgeBg: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    borderHover: "hover:border-purple-500/50",
    accentHex: "#a855f7",
  },
  {
    id: "neon-cyan",
    name: "Neon Cyan & Violet",
    primaryGradient: "from-cyan-500 via-blue-600 to-fuchsia-600",
    badgeBg: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    borderHover: "hover:border-cyan-500/50",
    accentHex: "#06b6d4",
  },
  {
    id: "emerald-dark",
    name: "Emerald Quantum",
    primaryGradient: "from-emerald-500 via-teal-600 to-cyan-600",
    badgeBg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    borderHover: "hover:border-emerald-500/50",
    accentHex: "#10b981",
  },
  {
    id: "sunset-gold",
    name: "Sunset Obsidian",
    primaryGradient: "from-amber-500 via-rose-600 to-purple-600",
    badgeBg: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    borderHover: "hover:border-amber-500/50",
    accentHex: "#f59e0b",
  },
];

export const TEMPLATES: TemplateItem[] = [
  {
    id: "nexus-ai",
    title: "NexusAI Analytics Platform",
    description: "Modern dark SaaS landing page with real-time metric cards, interactive grid, and gradient CTAs.",
    category: "SaaS & AI",
    theme: "cyber-purple",
    badge: "Popular",
    htmlCode: `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NexusAI Analytics</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; }
    .gradient-text {
      background: linear-gradient(135deg, #c084fc 0%, #60a5fa 50%, #38bdf8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen">
  <header class="border-b border-slate-800/80 bg-slate-950/80 sticky top-0 backdrop-blur-md z-50">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3 font-bold text-lg">
        <span class="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center text-white text-sm">✦</span>
        <span>Nexus<span class="gradient-text">AI</span></span>
      </div>
      <nav class="hidden md:flex gap-8 text-sm text-slate-300 font-medium">
        <a href="#" class="hover:text-purple-400">Product</a>
        <a href="#" class="hover:text-purple-400">Solutions</a>
        <a href="#" class="hover:text-purple-400">Pricing</a>
        <a href="#" class="hover:text-purple-400">Enterprise</a>
      </nav>
      <button class="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg hover:opacity-90 shadow-lg shadow-purple-600/20">
        Get Started
      </button>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-6 py-20 text-center">
    <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold mb-8">
      ✦ Powered by Next-Gen Predictive Neural Engine
    </div>
    <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
      Turn Raw Data Into <br/>
      <span class="gradient-text">Real-Time Revenue Intelligence</span>
    </h1>
    <p class="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
      Automate predictive forecasting, prevent customer churn, and orchestrate growth with autonomous AI pipelines.
    </p>
    <div class="flex items-center justify-center gap-4 mb-16">
      <button class="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 font-semibold rounded-xl text-white shadow-xl shadow-purple-600/30 hover:scale-105 transition-all">
        Start Free 14-Day Trial
      </button>
      <button class="px-8 py-4 bg-slate-900 border border-slate-800 text-slate-300 font-medium rounded-xl hover:bg-slate-800">
        Book Live Demo
      </button>
    </div>

    <!-- Live Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
      <div class="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
        <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Monthly Recurring Revenue</div>
        <div class="text-3xl font-extrabold text-white">$284,500</div>
        <div class="mt-2 text-xs text-emerald-400 font-medium">↑ +24.8% vs last month</div>
      </div>
      <div class="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
        <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Predictive LTV</div>
        <div class="text-3xl font-extrabold text-white">$4,850</div>
        <div class="mt-2 text-xs text-purple-400 font-medium">✦ AI Confidence 99.4%</div>
      </div>
      <div class="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
        <div class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Churn Risk Score</div>
        <div class="text-3xl font-extrabold text-white">0.42%</div>
        <div class="mt-2 text-xs text-blue-400 font-medium">⚡ 12 Alerts Mitigated</div>
      </div>
    </div>
  </main>
</body>
</html>`,
  },
  {
    id: "cyberpunk-store",
    title: "Veloce Hypercars Showcase",
    description: "High-contrast dark luxury showcase with 3D car stats, interactive hero specs, and neon glow accents.",
    category: "Automotive & Luxury",
    theme: "neon-cyan",
    badge: "Featured",
    htmlCode: `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VELOCE Hypercars</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;900&display=swap" rel="stylesheet">
</head>
<body class="bg-black text-white font-sans min-h-screen">
  <nav class="p-6 flex items-center justify-between max-w-7xl mx-auto border-b border-zinc-900">
    <span class="text-2xl font-black tracking-widest text-cyan-400">VELOCE</span>
    <div class="flex gap-8 text-sm uppercase tracking-widest text-zinc-400">
      <a href="#" class="hover:text-cyan-400">Models</a>
      <a href="#" class="hover:text-cyan-400">Innovation</a>
      <a href="#" class="hover:text-cyan-400">Configurator</a>
    </div>
    <button class="px-5 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black font-bold uppercase text-xs tracking-widest transition-all">
      Reserve
    </button>
  </nav>

  <section class="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    <div>
      <span class="text-xs font-mono text-cyan-400 tracking-widest uppercase">Pure Electric Precision</span>
      <h1 class="text-6xl font-black tracking-tight mt-2 mb-6">
        VELOCE <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">APEX V12</span>
      </h1>
      <p class="text-zinc-400 text-lg mb-8">
        1,900 HP. 0-60 mph in 1.74s. Pushing the absolute physics boundaries of zero-emission track hypercars.
      </p>
      <div class="grid grid-cols-3 gap-4 mb-8">
        <div class="border-l-2 border-cyan-500 pl-4">
          <div class="text-2xl font-bold">1,900 HP</div>
          <div class="text-xs text-zinc-500 uppercase">Quad Motors</div>
        </div>
        <div class="border-l-2 border-fuchsia-500 pl-4">
          <div class="text-2xl font-bold">1.74s</div>
          <div class="text-xs text-zinc-500 uppercase">0-60 MPH</div>
        </div>
        <div class="border-l-2 border-cyan-500 pl-4">
          <div class="text-2xl font-bold">258 MPH</div>
          <div class="text-xs text-zinc-500 uppercase">Top Speed</div>
        </div>
      </div>
      <button class="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black uppercase tracking-widest text-sm hover:opacity-90">
        Build Your Custom Spec
      </button>
    </div>
    <div class="relative bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 flex items-center justify-center min-h-[350px]">
      <div class="text-center">
        <div class="text-8xl mb-4">🏎️</div>
        <div class="text-sm font-mono text-cyan-400">Carbon Aero Monocoque Architecture</div>
      </div>
    </div>
  </section>
</body>
</html>`,
  },
  {
    id: "aura-fitness",
    title: "Aura Health & Mindfulness App",
    description: "Sleek wellness website with dark emerald theme, habit streak timers, and audio meditation tracks.",
    category: "Health & Fitness",
    theme: "emerald-dark",
    badge: "Trending",
    htmlCode: `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Aura Mind & Body</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-zinc-950 text-emerald-100 min-h-screen">
  <nav class="max-w-6xl mx-auto p-6 flex justify-between items-center">
    <div class="flex items-center gap-2 text-xl font-bold text-emerald-400">
      <span>🌿</span>
      <span>AURA</span>
    </div>
    <div class="flex gap-6 text-sm text-zinc-400">
      <a href="#" class="hover:text-emerald-300">Meditation</a>
      <a href="#" class="hover:text-emerald-300">Sleep</a>
      <a href="#" class="hover:text-emerald-300">Biometrics</a>
    </div>
  </nav>

  <main class="max-w-4xl mx-auto px-6 py-20 text-center">
    <h1 class="text-5xl font-extrabold text-white mb-6">
      Master Your Mind. <br/>
      <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Elevate Daily Vitality.</span>
    </h1>
    <p class="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
      Guided breathwork, circadian sleep alignment, and AI-driven stress recovery tailored to your heart rate variability.
    </p>
    <div class="bg-zinc-900 border border-emerald-900/50 rounded-3xl p-8 max-w-lg mx-auto shadow-2xl">
      <div class="text-xs uppercase text-emerald-400 font-semibold mb-2">Today's Practice</div>
      <div class="text-2xl font-bold text-white mb-4">Deep Focus & Resonant Breathing</div>
      <div class="flex items-center justify-center gap-4">
        <button class="w-12 h-12 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold text-xl hover:scale-110 transition-transform">
          ▶
        </button>
        <span class="text-sm text-zinc-400 font-mono">15 Minutes • Calm State</span>
      </div>
    </div>
  </main>
</body>
</html>`,
  }
];
