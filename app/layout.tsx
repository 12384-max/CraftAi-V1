import React from "react";
import "./globals.css";

export const metadata = {
  title: "CraftAI - AI Website Builder",
  description: "Complete AI Website Builder platform that crafts responsive websites, interactive web applications, and landing pages instantly using AI prompts.",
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
}
