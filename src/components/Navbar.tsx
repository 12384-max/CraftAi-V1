import React from "react";
import { Sparkles, Code2, ShieldCheck, DollarSign, BookOpen, Clock, User, PlusCircle } from "lucide-react";
import { ViewMode, UserProfile } from "../types";

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  onOpenAuth: () => void;
  onOpenNewProject: () => void;
  user: UserProfile | null;
  historyCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenAuth,
  onOpenNewProject,
  user,
  historyCount,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 glass backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => onNavigate("landing")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-500 p-0.5 shadow-lg shadow-purple-600/30 group-hover:shadow-purple-600/50 transition-all">
            <div className="w-full h-full bg-[#030014] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-purple-300 transition-colors">
                Craft<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">AI</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full glass-pill text-purple-300 border border-purple-500/30">
                v2.5
              </span>
            </div>
            <span className="text-[10px] text-white/50 -mt-0.5 hidden sm:inline">AI Website Builder</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 glass-pill p-1 rounded-full border border-white/10">
          <button
            onClick={() => onNavigate("landing")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === "landing"
                ? "bg-purple-600/30 text-white border border-purple-500/40 shadow-sm"
                : "text-white/70 hover:text-white hover:bg-white/5"
            }`}
          >
            Studio
          </button>
          <button
            onClick={() => onNavigate("pricing")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === "pricing"
                ? "bg-purple-600/30 text-white border border-purple-500/40 shadow-sm"
                : "text-white/70 hover:text-white hover:bg-white/5"
            }`}
          >
            Pricing
          </button>
          <button
            onClick={() => onNavigate("docs")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              currentView === "docs"
                ? "bg-purple-600/30 text-white border border-purple-500/40 shadow-sm"
                : "text-white/70 hover:text-white hover:bg-white/5"
            }`}
          >
            Docs
          </button>
          {historyCount > 0 && (
            <button
              onClick={() => onNavigate("history")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                currentView === "history"
                  ? "bg-purple-600/30 text-white border border-purple-500/40 shadow-sm"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>History ({historyCount})</span>
            </button>
          )}
        </nav>

        {/* User Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenNewProject}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white/80 glass hover:text-white hover:bg-white/10 transition-all border border-white/10"
          >
            <PlusCircle className="w-3.5 h-3.5 text-purple-400" />
            <span>New Site</span>
          </button>

          {user ? (
            <div
              onClick={onOpenAuth}
              className="flex items-center gap-2 p-1.5 pr-3 rounded-full glass hover:border-purple-500/40 cursor-pointer transition-all border border-white/10"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center font-bold text-white text-xs">
                {user.name.charAt(0)}
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-xs font-semibold text-white leading-tight">{user.name}</span>
                <span className="text-[10px] text-purple-300 font-medium">{user.tier} Plan</span>
              </div>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="glow-btn px-5 py-2 text-xs font-bold text-white rounded-full transition-all"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
