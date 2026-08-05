import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { PromptSection } from "./components/PromptSection";
import { CanvasWorkspace } from "./components/CanvasWorkspace";
import { FeatureCards } from "./components/FeatureCards";
import { Showcase } from "./components/Showcase";
import { PricingSection } from "./components/PricingSection";
import { DocsSection } from "./components/DocsSection";
import { AuthModal } from "./components/AuthModal";
import { ExportModal } from "./components/ExportModal";
import { Footer } from "./components/Footer";
import { ViewMode, GeneratedWebsite, UserProfile, TemplateItem } from "./types";
import { TEMPLATES } from "./data/templates";
import { Sparkles, Clock, ArrowRight, Eye, Trash2 } from "lucide-react";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>("landing");
  const [currentWebsite, setCurrentWebsite] = useState<GeneratedWebsite | null>(null);
  const [history, setHistory] = useState<GeneratedWebsite[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [user, setUser] = useState<UserProfile | null>({
    name: "Developer",
    email: "dev@craftai.io",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    tier: "Pro",
    creditsLeft: 99,
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem("craftai_history");
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
    } catch (e) {
      console.error("Failed to load saved history", e);
    }
  }, []);

  // Save history to localStorage
  const saveToHistory = (site: GeneratedWebsite) => {
    setHistory((prev) => {
      const updated = [site, ...prev.filter((item) => item.id !== site.id)].slice(0, 20);
      try {
        localStorage.setItem("craftai_history", JSON.stringify(updated));
      } catch (err) {
        console.error("Failed to save history", err);
      }
      return updated;
    });
  };

  const handleGenerate = async (
    promptText: string,
    theme: string,
    framework: string,
    pages: string
  ) => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptText,
          theme,
          framework,
          pages,
          style: "modern-dark",
        }),
      });

      const data = await response.json();
      if (data.success && data.code) {
        const newSite: GeneratedWebsite = {
          id: "site-" + Date.now(),
          title: data.title || promptText.slice(0, 24),
          prompt: promptText,
          summary: data.summary || `AI Generated website for ${promptText}`,
          htmlCode: data.code,
          theme,
          framework,
          createdAt: new Date().toLocaleDateString(),
        };

        setCurrentWebsite(newSite);
        saveToHistory(newSite);
        setCurrentView("canvas");
      }
    } catch (error) {
      console.error("Generation error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectTemplate = (template: TemplateItem) => {
    const site: GeneratedWebsite = {
      id: "tpl-" + template.id,
      title: template.title,
      prompt: template.description,
      summary: template.description,
      htmlCode: template.htmlCode,
      theme: template.theme,
      framework: "react",
      createdAt: new Date().toLocaleDateString(),
    };
    setCurrentWebsite(site);
    saveToHistory(site);
    setCurrentView("canvas");
  };

  const handleRefineCode = (newCode: string) => {
    if (!currentWebsite) return;
    const updatedSite = { ...currentWebsite, htmlCode: newCode };
    setCurrentWebsite(updatedSite);
    saveToHistory(updatedSite);
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem("craftai_history");
    } catch (e) {}
  };

  return (
    <div className="min-h-screen bg-[#030014] mesh-gradient text-slate-100 font-sans flex flex-col selection:bg-purple-500 selection:text-white">
      {/* Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenNewProject={() => {
          setCurrentWebsite(null);
          setCurrentView("landing");
        }}
        user={user}
        historyCount={history.length}
      />

      {/* View Router */}
      <main className="flex-1">
        {currentView === "landing" && (
          <>
            <Hero />
            <PromptSection onGenerate={handleGenerate} isGenerating={isGenerating} />
            <FeatureCards />
            <Showcase onSelectTemplate={handleSelectTemplate} />
          </>
        )}

        {currentView === "canvas" && currentWebsite && (
          <CanvasWorkspace
            website={currentWebsite}
            onBack={() => setCurrentView("landing")}
            onExport={() => setIsExportOpen(true)}
            onRefineCode={handleRefineCode}
          />
        )}

        {currentView === "pricing" && (
          <PricingSection
            onUpgrade={(plan) => {
              if (user) {
                setUser({ ...user, tier: plan as any });
              }
              setIsAuthOpen(true);
            }}
          />
        )}

        {currentView === "docs" && <DocsSection />}

        {currentView === "history" && (
          <div className="max-w-5xl mx-auto px-4 py-12">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-400" />
                <h1 className="text-2xl font-bold text-white">Project History</h1>
              </div>
              {history.length > 0 && (
                <button
                  onClick={handleClearHistory}
                  className="text-xs text-slate-400 hover:text-red-400 flex items-center gap-1 font-semibold"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear History
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="text-center py-20 bg-slate-900/40 rounded-2xl border border-slate-800">
                <p className="text-slate-400 text-sm mb-4">No generated websites in history yet.</p>
                <button
                  onClick={() => setCurrentView("landing")}
                  className="px-5 py-2.5 bg-purple-600 text-white font-bold text-xs rounded-xl"
                >
                  Create Your First Website
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {history.map((site) => (
                  <div
                    key={site.id}
                    className="p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500/40 flex flex-col justify-between transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                        <span className="font-semibold text-purple-300">{site.createdAt}</span>
                        <span className="uppercase text-[10px] bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          {site.theme}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white mb-1">{site.title}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2 mb-4">{site.prompt}</p>
                    </div>
                    <button
                      onClick={() => {
                        setCurrentWebsite(site);
                        setCurrentView("canvas");
                      }}
                      className="w-full py-2 bg-slate-800 hover:bg-purple-600 text-slate-200 hover:text-white font-semibold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> Open in Canvas Studio
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      {currentView !== "canvas" && <Footer onNavigate={(v) => setCurrentView(v)} />}

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={(u) => setUser(u)}
        onLogout={() => setUser(null)}
        currentUser={user}
      />

      {currentWebsite && (
        <ExportModal
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          website={currentWebsite}
        />
      )}
    </div>
  );
}
