import React, { useState } from "react";
import TemplateStorefront from "./components/TemplateStorefront";
import { Sparkles, Layers, Heart, Folder, BookOpen, Compass, ChevronRight, Share2, Plus, LogIn } from "lucide-react";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>("Templates");

  // Silent action logs for background tracking
  const handleLogAction = (msg: string) => {
    console.log(`[White Cosmos System] ${msg}`);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans flex flex-col relative overflow-x-hidden selection:bg-neutral-900 selection:text-white">
      
      {/* Absolute silent minimalist layout lines for subtle architectural background texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f4f4f5_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f5_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-80" />
      
      {/* 2. BRIGHT GORGEOUS v0 CUSTOMER HEADER SYSTEM */}
      <header className="border-b border-neutral-200/80 bg-white/95 backdrop-blur-md px-6 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shrink-0 select-none z-40 sticky top-0 shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
        
        {/* Logo and branding info */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center font-display text-white text-sm font-black tracking-tighter">
            v0
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-sans font-black text-sm tracking-[0.2em] uppercase text-black">
                WHITE COSMOS
              </h1>
              <span className="text-[8.5px] font-mono bg-neutral-100 border border-neutral-200 text-neutral-600 px-2 py-0.5 rounded-md uppercase font-bold tracking-wider">
                WORLD CLASS CLONE
              </span>
            </div>
            <p className="text-[10px] text-neutral-400 font-sans tracking-wide">
              Ultra-Clean Luxury Templates Ecosystem
            </p>
          </div>
        </div>

        {/* Horizontal Navigation mirroring real v0.dev header links */}
        <nav className="flex items-center flex-wrap gap-1 font-sans text-xs font-medium">
          {[
            { id: "Templates", label: "Templates", active: true },
            { id: "Resources", label: "Resources", active: false },
            { id: "Enterprise", label: "Enterprise", active: false },
            { id: "Pricing", label: "Pricing", active: false },
            { id: "FAQ", label: "Students & FAQ", active: false }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                handleLogAction(`Navigation: Swapped header link to ${item.id}`);
              }}
              className={`px-3.5 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                activeTab === item.id
                  ? "bg-neutral-100 text-black font-bold"
                  : "text-neutral-500 hover:text-black hover:bg-neutral-50"
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Premium authorization buttons identical to high-end portals */}
        <div className="flex items-center gap-2.5 justify-end">
          
          <button 
            onClick={() => {
              handleLogAction("Auth action: Initialize guest sign-in simulation.");
              alert("Guest session activated. Saved preferences stored to browser cache.");
            }}
            className="px-3.5 py-1.5 border border-neutral-250 hover:border-neutral-400 rounded-lg text-xs font-bold text-neutral-700 hover:text-black transition cursor-pointer flex items-center gap-1.5 bg-white"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>

          <button
            onClick={() => {
              handleLogAction("Auth action: Dispatched premium register modal.");
              alert("Welcome! Signing up triggers absolute archive synchronization.");
            }}
            className="px-3.5 py-1.5 bg-black hover:bg-neutral-850 rounded-lg text-xs font-bold text-white transition cursor-pointer flex items-center gap-1"
          >
            <span>Sign Up</span>
          </button>

        </div>

      </header>

      {/* 3. CORE CONTENT AREA */}
      <main className="flex-grow w-full max-w-[1550px] mx-auto flex flex-col z-10 relative">
        <TemplateStorefront logAction={handleLogAction} />
      </main>

      {/* 4. HIGH-END BRAND FOOTER */}
      <footer className="border-t border-neutral-200/80 bg-neutral-50/50 py-8 px-6 text-center text-[11px] text-neutral-400 font-sans tracking-wide select-none z-10">
        <div className="max-w-xl mx-auto space-y-2">
          <p className="font-bold text-neutral-600 uppercase tracking-widest text-[9.5px]">White Cosmos Ecosystem</p>
          <p className="text-[10px] text-neutral-400 font-light leading-relaxed">
            Delivering absolute digital couture. Inspired by quiet luxury foundations, and compiled on clean lightweight structures designed for extreme performance.
          </p>
          <p className="pt-2 text-[9.5px] font-mono opacity-70">
            CURRENT TIME UTC: 2026 • ALL REPRODUCTION RIGHTS EXAMINED.
          </p>
        </div>
      </footer>
      
    </div>
  );
}
