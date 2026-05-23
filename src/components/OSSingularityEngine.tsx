import React, { useState } from "react";
import { SingularityBrand, SingularityProduct } from "../types";
import { Sparkles, ArrowRight, RefreshCw, Layers, ShieldCheck, Zap, Star, Layout, PenTool, CheckCircle, AlertCircle, Download } from "lucide-react";
import { motion } from "motion/react";

interface OSSingularityEngineProps {
  onInjectProcess: (procName: string) => void;
  logAction: (msg: string) => void;
}

const PRESETS = [
  {
    label: "Obsidian Goth • 漆黑先锋",
    prompt: "A Rick Owens style extreme asymmetric obsidian garment vault with cold basalt structures",
    icon: "🌑"
  },
  {
    label: "Organic Clay • 素泥茶室",
    prompt: "A quiet-luxury organic clay teahouse atelier, utilizing soft mineral tones and coarse textures",
    icon: "🏺"
  },
  {
    label: "Cyber Tech Membrane • 零重极点",
    prompt: "A high-performance vacuum-molded technical wear shelter, raw carbon frames and metal snaps",
    icon: "🪐"
  },
  {
    label: "Minimalist Atelier • 极简丝绸",
    prompt: "An intellectual ivory silk showroom with structured drapery and fluid high-end tailoring",
    icon: "✨"
  }
];

export default function OSSingularityEngine({
  onInjectProcess,
  logAction
}: OSSingularityEngineProps) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [generationPhase, setGenerationPhase] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"PREVIEW" | "EVALUATION">("PREVIEW");
  const [brand, setBrand] = useState<SingularityBrand | null>(null);
  const [injected, setInjected] = useState(false);

  const simulateProgress = (text: string, ms: number): Promise<void> => {
    return new Promise(resolve => {
      setGenerationPhase(text);
      setTimeout(resolve, ms);
    });
  };

  const handleGenerate = async (selectedPrompt?: string) => {
    const targetPrompt = selectedPrompt || prompt;
    if (!targetPrompt.trim()) return;

    setLoading(true);
    setInjected(false);
    logAction(`Singularity Triggered: Brand Escalation for Prompt "${targetPrompt}"`);

    // Beautiful step-by-step pipeline compile simulation
    try {
      await simulateProgress("Phase 1/5: Extracting semantic visual vectors & brand DNA coordinates...", 1000);
      await simulateProgress("Phase 2/5: Designing custom visual guidelines & typography scales...", 800);
      await simulateProgress("Phase 3/5: Generating organic copywriting products & editorial blocks...", 900);
      await simulateProgress("Phase 4/5: Escalating boilerplate templates into premium custom structures...", 700);
      await simulateProgress("Phase 5/5: Running fashion director evaluation audit & sandbox build checks...", 600);

      const res = await fetch("/api/os/singularity-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: targetPrompt })
      });

      if (!res.ok) throw new Error("Singularity Kernal busy");
      const data = await res.json();
      setBrand(data);
      logAction(`Singularity Escalation Success: Generated high-fidelity trademark: "${data.brandName}"`);
    } catch (err) {
      logAction(`Singularity Failure: Error escalating template files.`);
    } finally {
      setLoading(false);
      setGenerationPhase("");
    }
  };

  const handleInjectToOS = () => {
    if (!brand) return;
    onInjectProcess(`Shopfront-${brand.brandName.split(" ")[0]}`);
    logAction(`Injected custom premium blueprint "${brand.brandName}" into active OS cluster.`);
    setInjected(true);
  };

  const handleDownloadJSON = () => {
    if (!brand) return;
    const dataStr = JSON.stringify(brand, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const cleanName = brand.brandName.replace(/[•\s·]+/g, "-").toLowerCase();
    link.href = url;
    link.download = `${cleanName || "brand"}-blueprint.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    logAction(`Brand Asset: Downloaded design specs for "${brand.brandName}" as JSON`);
  };

  return (
    <div id="singularity-engine" className="border border-zinc-800/80 bg-cosmos-gray/70 rounded-lg p-5 flex flex-col min-h-[520px]">
      {/* Header telemetry bar */}
      <div className="flex justify-between items-center border-b border-zinc-800 pb-3 mb-4 shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <h2 className="font-display font-semibold text-sm uppercase tracking-widest text-zinc-200">
            Singularity Brand Optimizer (奇点系统)
          </h2>
        </div>
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
          BOILERPLATE TEMPLATE PREMIUMIZER
        </span>
      </div>

      {/* Intro info card */}
      <div className="bg-gradient-to-r from-blue-950/20 via-black/20 to-transparent border border-zinc-800/60 p-3.5 rounded-lg mb-4 text-xs select-none">
        <div className="flex items-center gap-2 text-zinc-200 font-semibold mb-1">
          <Layers className="w-4 h-4 text-blue-400" />
          <span>One-Sentence Branding Core (一句化开店 • 模板品牌化)</span>
        </div>
        <p className="text-zinc-400 font-light leading-relaxed">
          The AI Singularity Engine raises cookie-cutter templates into high-luxury branded workspaces. 
          By inputting a simple sentence, our cognitive design layers dynamically synthesize typography ratios, 
          custom hex palettes, bespoke product structures, and editorial essays to establish premium brand presence.
        </p>
      </div>

      {/* Input section or progress area */}
      {!loading && !generationPhase ? (
        <div className="space-y-3 shrink-0">
          <div className="flex gap-2.5">
            <div className="flex-1 bg-black rounded border border-zinc-800 px-3 py-2 flex items-center gap-2">
              <input
                type="text"
                placeholder="Describe your design vision (e.g. 'A raw concrete boutique with distressed brass accessories and fluid tailoring')"
                className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none placeholder-zinc-700"
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
              />
            </div>
            <button
              onClick={() => handleGenerate()}
              disabled={!prompt.trim()}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 disabled:from-zinc-900 disabled:to-zinc-900 disabled:text-zinc-650 disabled:border-zinc-800 text-white font-mono text-xs font-bold px-5 rounded border border-blue-500 hover:from-blue-500 hover:to-indigo-500 flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap"
            >
              Escalate <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Preset Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {PRESETS.map(pre => (
              <button
                key={pre.label}
                onClick={() => {
                  setPrompt(pre.prompt);
                  handleGenerate(pre.prompt);
                }}
                className="bg-black/30 hover:bg-zinc-900/40 p-2 rounded text-left border border-zinc-900 hover:border-zinc-800 transition text-[11px] font-mono group cursor-pointer"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span>{pre.icon}</span>
                  <span className="text-zinc-300 font-semibold group-hover:text-white transition-colors">{pre.label}</span>
                </div>
                <p className="text-zinc-550 text-zinc-500 text-[9px] line-clamp-1 font-light leading-tight">{pre.prompt}</p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Loader Pipeline State */
        <div className="flex-1 flex flex-col items-center justify-center p-8 bg-black/40 border border-zinc-900 rounded-lg">
          <div className="flex flex-col items-center max-w-md text-center space-y-4">
            <RefreshCw className="w-8 h-8 animate-spin text-amber-400" />
            <div className="space-y-1.5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-200">
                AI COGNITIVE ESCALATION PIPELINE ACTIVE
              </h3>
              <p className="font-mono text-[11px] text-amber-400 font-bold max-w-xs break-words leading-relaxed animate-pulse">
                {generationPhase}
              </p>
            </div>
            <div className="w-48 bg-zinc-900 h-1 rounded overflow-hidden">
              <div className="bg-amber-400 h-full w-23 animate-[shuttle_1.5s_infinite_linear]"></div>
            </div>
          </div>
        </div>
      )}

      {/* Render Generated Brand Details */}
      {brand && !loading && (
        <div className="flex-1 min-h-0 mt-5 border border-zinc-800 rounded-lg overflow-hidden flex flex-col bg-black/30">
          {/* Workspace Controls */}
          <div className="flex justify-between items-center bg-zinc-950 p-3 border-b border-zinc-900 shrink-0">
            <div className="flex gap-1.5 text-[11px] font-mono">
              <button
                onClick={() => setActiveTab("PREVIEW")}
                className={`px-3 py-1 rounded cursor-pointer select-none border transition ${
                  activeTab === "PREVIEW" ? "bg-zinc-800 text-white border-zinc-700 font-bold" : "text-zinc-500 hover:text-zinc-400 border-transparent"
                }`}
              >
                Live Storefront Screen (模板实时生成)
              </button>
              <button
                onClick={() => setActiveTab("EVALUATION")}
                className={`px-3 py-1 rounded cursor-pointer select-none border transition ${
                  activeTab === "EVALUATION" ? "bg-zinc-800 text-white border-zinc-700 font-bold" : "text-zinc-500 hover:text-zinc-400 border-transparent"
                }`}
              >
                AI Fashion Director Critique & Scores
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleDownloadJSON}
                className="px-3.5 py-1 text-[11px] font-bold font-mono rounded select-none border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-600 text-amber-400 cursor-pointer flex items-center gap-1 transition"
                title="Download Brand Details as JSON Asset"
              >
                <Download className="w-3.5 h-3.5" />
                Download JSON Specs
              </button>
              <button
                onClick={handleInjectToOS}
                disabled={injected}
                className={`px-3.5 py-1 text-[11px] font-bold font-mono rounded select-none border cursor-pointer flex items-center gap-1 transition ${
                  injected
                    ? "bg-emerald-950/40 text-emerald-400 border-emerald-900/50 cursor-default"
                    : "bg-blue-600 hover:bg-blue-500 text-white border-blue-500"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                {injected ? "Synchronized to OS Registry" : "Inject Brand Blueprint to OS Sandbox"}
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto scrollbar p-4">
            {/* Tab 1: Mock premium branded storefront live mockup */}
            {activeTab === "PREVIEW" && (
              <div
                className="rounded-lg p-6 font-sans border shadow-xl relative overflow-hidden transition-all duration-700"
                style={{
                  backgroundColor: brand.colors.background,
                  color: brand.colors.text,
                  borderColor: brand.colors.subtle
                }}
              >
                {/* Visual grid watermark details simulating avant-garde fine catalog spacing */}
                <div
                  className="absolute inset-0 opacity-[0.03] pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(${brand.colors.text} 1px, transparent 1px)`,
                    backgroundSize: "24px 24px"
                  }}
                ></div>

                {/* Simulated Brand Nav belt */}
                <div className="flex justify-between items-center pb-6 border-b border-zinc-300/30 shrink-0 select-none relative z-10">
                  <span
                    className="tracking-widest uppercase text-base"
                    style={{
                      fontFamily: brand.typography.display === "Space Grotesk" ? "Space Grotesk" : brand.typography.display === "Playfair Display" ? "Playfair Display" : "Outfit",
                      fontWeight: 700
                    }}
                  >
                    {brand.brandName}
                  </span>
                  <div className="flex gap-4 text-[10px] tracking-widest uppercase opacity-70 font-light">
                    <span>Curations</span>
                    <span>Editorial</span>
                    <span>Atelier</span>
                  </div>
                </div>

                {/* Slogan & Vibe hero spotlight */}
                <div className="py-12 text-center md:py-16 relative z-10">
                  <div className="max-w-xl mx-auto space-y-4">
                    <p
                      className="text-2xl md:text-3.5xl tracking-tight leading-snug font-light italic"
                      style={{
                        fontFamily: brand.typography.display === "Space Grotesk" ? "Space Grotesk" : brand.typography.display === "Playfair Display" ? "Playfair Display" : "Outfit"
                      }}
                    >
                      “{brand.slogan}”
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <span className="h-[1px] w-6 opacity-30" style={{ backgroundColor: brand.colors.text }}></span>
                      <span className="text-[9px] uppercase tracking-widest opacity-60 font-mono">
                        Designer Style: {brand.typography.style}
                      </span>
                      <span className="h-[1px] w-6 opacity-30" style={{ backgroundColor: brand.colors.text }}></span>
                    </div>
                  </div>
                </div>

                {/* Premium Product Grid Section */}
                <div className="mt-6 select-none relative z-10">
                  <span className="text-[10px] uppercase tracking-widest opacity-50 block mb-6 font-mono">
                    BESPOKE PRODUCT蓝图
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {brand.products.map((prod, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded border flex flex-col justify-between h-[340px] transition-all hover:translate-y-[-2px]"
                        style={{
                          borderColor: brand.colors.subtle,
                          backgroundColor: `${brand.colors.text}06`
                        }}
                      >
                        {/* Blueprint Visual schematic outline SVG */}
                        <div
                          className="h-32 rounded border flex flex-col justify-between p-2 relative overflow-hidden"
                          style={{
                            borderColor: `${brand.colors.text}1F`,
                            backgroundColor: `${brand.colors.background}`
                          }}
                        >
                          <div className="text-[8px] font-mono opacity-40">BluePrint Rev-{104 + idx}</div>
                          {/* Sketch lines */}
                          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 80">
                            {brand.typography.style === "Brutalist" && (
                              <rect x="25" y="15" width="50" height="50" fill="none" stroke={brand.colors.accent} strokeWidth="1" opacity="0.35" />
                            )}
                            {brand.typography.style === "Minimalist" && (
                              <circle cx="50" cy="40" r="22" fill="none" stroke={brand.colors.accent} strokeWidth="1" opacity="0.35" />
                            )}
                            {brand.typography.style === "Avant-Garde" && (
                              <polygon points="50,15 78,60 22,60" fill="none" stroke={brand.colors.accent} strokeWidth="1" opacity="0.35" />
                            )}
                            {brand.typography.style === "Intellectual" && (
                              <ellipse cx="50" cy="40" rx="28" ry="18" fill="none" stroke={brand.colors.accent} strokeWidth="1" opacity="0.35" />
                            )}
                            {/* Technical dimensions lines */}
                            <line x1="5" y1="40" x2="95" y2="40" stroke={`${brand.colors.text}`} strokeWidth="0.5" strokeDasharray="2,2" opacity="0.15" />
                            <line x1="50" y1="5" x2="50" y2="75" stroke={`${brand.colors.text}`} strokeWidth="0.5" strokeDasharray="2,2" opacity="0.15" />
                          </svg>
                          <span className="text-[9px] font-mono text-right opacity-60 italic">{prod.silhouette}</span>
                        </div>

                        {/* Title, structure & pricing */}
                        <div className="mt-4 space-y-2 flex-1 flex flex-col justify-between">
                          <div className="space-y-1">
                            <div className="flex justify-between items-baseline">
                              <h4 className="font-medium text-xs tracking-tight">{prod.name}</h4>
                              <span className="text-xs font-mono font-bold" style={{ color: brand.colors.accent }}>{prod.price}</span>
                            </div>
                            <p className="text-[10px] opacity-70 font-light leading-relaxed line-clamp-2">{prod.description}</p>
                          </div>

                          <div className="pt-2 border-t border-dashed text-[8.5px] font-mono opacity-50 space-y-0.5" style={{ borderColor: brand.colors.subtle }}>
                            <div>Material: {prod.material}</div>
                            <div>Dimension: Structural Scale Adaptive</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Editorial story catalog block */}
                <div
                  className="mt-12 pt-8 border-t flex flex-col md:flex-row gap-6 select-none relative z-10"
                  style={{ borderColor: `${brand.colors.text}1F` }}
                >
                  <div className="md:w-1/3">
                    <span className="text-[10px] font-mono uppercase tracking-widest opacity-50 block mb-1">
                      Editorial Story
                    </span>
                    <h3
                      className="text-lg md:text-xl font-semibold tracking-tight leading-snug"
                      style={{
                        fontFamily: brand.typography.display === "Space Grotesk" ? "Space Grotesk" : brand.typography.display === "Playfair Display" ? "Playfair Display" : "Outfit"
                      }}
                    >
                      {brand.editorialBlock.title}
                    </h3>
                  </div>
                  <div className="md:w-2/3">
                    <p className="text-xs opacity-80 leading-relaxed font-light whitespace-pre-line">
                      {brand.editorialBlock.body}
                    </p>
                  </div>
                </div>

                {/* Vibe description footer block */}
                <div
                  className="mt-12 pt-4 border-t flex justify-between items-center text-[9px] font-mono uppercase opacity-50 relative z-10"
                  style={{ borderColor: `${brand.colors.text}1F` }}
                >
                  <span>{brand.designerVibe}</span>
                  <span>PREMIUM TEMPLATE BRAND CERTIFIED</span>
                </div>
              </div>
            )}

            {/* Tab 2: AI Fashion Director Quality Evaluation and Scores */}
            {activeTab === "EVALUATION" && (
              <div className="space-y-6">
                {/* 4 Custom Score Dials */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Dial 1: Visual Tension */}
                  <div className="bg-zinc-950/70 border border-zinc-900 rounded-lg p-4 flex flex-col items-center justify-between text-center min-h-[140px]">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Visual Tension</span>
                    <div className="relative flex items-center justify-center my-2">
                      <svg className="w-16 h-16 transform -rotate-95">
                        <circle cx="32" cy="32" r="28" fill="none" stroke="#1f2026" strokeWidth="4.5" />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="4.5"
                          strokeDasharray={175}
                          strokeDashoffset={175 - (175 * brand.scores.visualTension) / 100}
                        />
                      </svg>
                      <span className="absolute font-mono text-sm text-bone-white font-bold">{brand.scores.visualTension}%</span>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-400">Asymmetric layout scale coefficient</span>
                  </div>

                  {/* Dial 2: Luxury Feeling */}
                  <div className="bg-zinc-950/70 border border-zinc-900 rounded-lg p-4 flex flex-col items-center justify-between text-center min-h-[140px]">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Luxury Feeling</span>
                    <div className="relative flex items-center justify-center my-2">
                      <svg className="w-16 h-16 transform -rotate-95">
                        <circle cx="32" cy="32" r="28" fill="none" stroke="#1f2026" strokeWidth="4.5" />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="4.5"
                          strokeDasharray={175}
                          strokeDashoffset={175 - (175 * brand.scores.luxuryFeeling) / 100}
                        />
                      </svg>
                      <span className="absolute font-mono text-sm text-bone-white font-bold">{brand.scores.luxuryFeeling}%</span>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-400">Quiet aesthetic color/whitespace choice</span>
                  </div>

                  {/* Dial 3: Structural Uniqueness */}
                  <div className="bg-zinc-950/70 border border-zinc-900 rounded-lg p-4 flex flex-col items-center justify-between text-center min-h-[140px]">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Structural Uniq</span>
                    <div className="relative flex items-center justify-center my-2">
                      <svg className="w-16 h-16 transform -rotate-95">
                        <circle cx="32" cy="32" r="28" fill="none" stroke="#1f2026" strokeWidth="4.5" />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="4.5"
                          strokeDasharray={175}
                          strokeDashoffset={175 - (175 * brand.scores.structuralUniqueness) / 100}
                        />
                      </svg>
                      <span className="absolute font-mono text-sm text-bone-white font-bold">{brand.scores.structuralUniqueness}%</span>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-400">Custom geometric layout drafting</span>
                  </div>

                  {/* Dial 4: Brand Consistency */}
                  <div className="bg-zinc-950/70 border border-zinc-900 rounded-lg p-4 flex flex-col items-center justify-between text-center min-h-[140px]">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Consistency DNA</span>
                    <div className="relative flex items-center justify-center my-2">
                      <svg className="w-16 h-16 transform -rotate-95">
                        <circle cx="32" cy="32" r="28" fill="none" stroke="#1f2026" strokeWidth="4.5" />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          fill="none"
                          stroke="#a855f7"
                          strokeWidth="4.5"
                          strokeDasharray={175}
                          strokeDashoffset={175 - (175 * brand.scores.brandConsistency) / 100}
                        />
                      </svg>
                      <span className="absolute font-mono text-sm text-bone-white font-bold">{brand.scores.brandConsistency}%</span>
                    </div>
                    <span className="text-[9px] font-mono text-zinc-400">Editorial copywriting cohesion</span>
                  </div>
                </div>

                {/* Fashion Review Analysis */}
                <div className="p-4 rounded-lg bg-zinc-900/30 border border-zinc-800 space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                    <PenTool className="w-4 h-4" /> AI Fashion Director Critique Analysis
                  </div>
                  <p className="text-zinc-300 leading-relaxed font-light text-xs font-sans whitespace-pre-line">
                    {brand.critique}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
