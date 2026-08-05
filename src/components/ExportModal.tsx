import React, { useState } from "react";
import { X, Copy, Check, Download, FileCode, Layers, Sparkles } from "lucide-react";
import { GeneratedWebsite } from "../types";

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  website: GeneratedWebsite;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, website }) => {
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"nextjs" | "react" | "html">("nextjs");

  if (!isOpen) return null;

  const nextJsLayout = `// app/layout.tsx - Next.js 16 Root Layout
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '${website.title || "CraftAI Website"}',
  description: '${website.summary || "Built with CraftAI Website Builder"}',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}`;

  const nextJsPage = `// app/page.tsx - Next.js 16 Main Page Component
import React from 'react';

export default function Page() {
  return (
    <main dangerouslySetInnerHTML={{ __html: \`${website.htmlCode.replace(/`/g, "\\`")}\` }} />
  );
}`;

  const globalsCss = `/* app/globals.css */
@import "tailwindcss";

@layer base {
  body {
    @apply bg-slate-950 text-slate-100 antialiased;
  }
}`;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFile(label);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([website.htmlCode], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(website.title || "craftai-site").toLowerCase().replace(/[^a-z0-0]/g, "-")}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-bold text-white">Export Code Bundle</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Format Selector Tabs */}
        <div className="flex items-center gap-2 my-4 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab("nextjs")}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === "nextjs"
                ? "bg-purple-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>Next.js 16 (App Router)</span>
          </button>

          <button
            onClick={() => setActiveTab("react")}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === "react"
                ? "bg-purple-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>React + Tailwind</span>
          </button>

          <button
            onClick={() => setActiveTab("html")}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeTab === "html"
                ? "bg-purple-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>Single File HTML</span>
          </button>
        </div>

        {/* Code Snippet Display */}
        <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs text-purple-200 overflow-auto leading-relaxed max-h-[350px]">
          {activeTab === "nextjs" && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2 font-sans font-semibold">
                  <span>1. app/layout.tsx</span>
                  <button
                    onClick={() => handleCopy(nextJsLayout, "layout")}
                    className="text-purple-400 hover:text-purple-300 flex items-center gap-1"
                  >
                    {copiedFile === "layout" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedFile === "layout" ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <pre>{nextJsLayout}</pre>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2 font-sans font-semibold">
                  <span>2. app/page.tsx</span>
                  <button
                    onClick={() => handleCopy(nextJsPage, "page")}
                    className="text-purple-400 hover:text-purple-300 flex items-center gap-1"
                  >
                    {copiedFile === "page" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedFile === "page" ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <pre>{nextJsPage}</pre>
              </div>
            </div>
          )}

          {activeTab === "react" && (
            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2 font-sans font-semibold">
                <span>App.tsx</span>
                <button
                  onClick={() => handleCopy(website.reactCode || website.htmlCode, "react")}
                  className="text-purple-400 hover:text-purple-300 flex items-center gap-1"
                >
                  {copiedFile === "react" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedFile === "react" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre>{website.reactCode || website.htmlCode}</pre>
            </div>
          )}

          {activeTab === "html" && (
            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2 font-sans font-semibold">
                <span>index.html</span>
                <button
                  onClick={() => handleCopy(website.htmlCode, "html")}
                  className="text-purple-400 hover:text-purple-300 flex items-center gap-1"
                >
                  {copiedFile === "html" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedFile === "html" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre>{website.htmlCode}</pre>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400">Zero dependencies required</span>
          <button
            onClick={handleDownloadHtml}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-purple-600/30"
          >
            <Download className="w-4 h-4" />
            <span>Download HTML File</span>
          </button>
        </div>
      </div>
    </div>
  );
};
