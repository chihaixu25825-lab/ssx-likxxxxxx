import React, { useState } from "react";
import { 
  Sparkles, ShieldCheck, Ruler, Sliders, Play, Trash2, 
  PlusCircle, Edit2, Check, RefreshCw, AlertCircle, Info, Lock, Unlock, 
  BarChart2, FileText, Globe, Tag, CheckCircle2, CloudLightning
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LuxuryLawEngine, TEMPLATE_LIBRARY_PROFILES } from "../premium-template-library";

interface TemplateControlCenterProps {
  logAction: (msg: string) => void;
}

export default function TemplateControlCenter({ logAction }: TemplateControlCenterProps) {
  // Navigation for User Control Center directory subpaths
  const [activeSubPath, setActiveSubPath] = useState<"dna-manager" | "template-manager" | "crawler-manager" | "luxury-law-manager" | "template-scoring" | "industry-manager">("luxury-law-manager");

  // DNA Manager simulated DB
  const [dnaProfiles, setDnaProfiles] = useState([
    { brand: "Hermès Paris", displayFont: "Playfair Display", spacing: "140px Void", lettersTracking: "0.15em", mainBg: "#FAF9F6" },
    { brand: "CELINE Paris", displayFont: "Playfair Display", spacing: "150px Void", lettersTracking: "0.18em", mainBg: "#FAF9F6" },
    { brand: "Acne Studios", displayFont: "Space Grotesk", spacing: "125px Void", lettersTracking: "0.08em", mainBg: "#FAF4F5" },
    { brand: "Blue Bottle", displayFont: "Outfit", spacing: "110px Void", lettersTracking: "0.05em", mainBg: "#FAF9F5" },
    { brand: "Stripe", displayFont: "Inter", spacing: "100px Void", lettersTracking: "0.02em", mainBg: "#FFFFFF" }
  ]);
  const [activeDnaEditIndex, setActiveDnaEditIndex] = useState<number | null>(null);

  // Template Manager simulated rows
  const [templates, setTemplates] = useState([
    { id: "tmpl-apparel", name: "Archival Ready-To-Wear Lookbook", category: "Apparel", score: 96, isLocked: false },
    { id: "tmpl-leather", name: "Premium Calfskin saddle Showcase", category: "Leather Bags", score: 99, isLocked: false },
    { id: "tmpl-ecom", name: "Editorial Brutalist Store Grid", category: "Retail E-Commerce", score: 94, isLocked: false },
    { id: "tmpl-gastro", name: "Kyoto Clean Wood Pour Cafe", category: "F&B Lifestyle", score: 92, isLocked: true },
    { id: "tmpl-shopify", name: "High-Conversion Essential Cushion", category: "Shopify D2C", score: 98, isLocked: false }
  ]);
  const [newTemplateName, setNewTemplateName] = useState("");

  // Crawler playground state
  const [crawlerUrl, setCrawlerUrl] = useState("zara.com");
  const [isCrawling, setIsCrawling] = useState(false);
  const [crawlerLogs, setCrawlerLogs] = useState<string[]>([]);
  const [harvestedBlocks, setHarvestedBlocks] = useState<{ name: string; visualWeight: string; entropy: number }[]>([]);

  // Luxury Law configurations
  const [minPaddingPx, setMinPaddingPx] = useState<number>(120);
  const [maxColorCount, setMaxColorCount] = useState<number>(3);
  const [maxCtaLimit, setMaxCtaLimit] = useState<number>(1);
  const [buttonCornersMode, setButtonCornersMode] = useState<"none" | "sm" | "md">("none");
  const [suppressGradientsRule, setSuppressGradientsRule] = useState<boolean>(true);

  // Industries settings
  const [industries, setIndustries] = useState([
    { key: "Fashion", brands: ["COS", "Acne Studios", "Toteme"], conversionRate: "4.2%" },
    { key: "Luxury Bags", brands: ["Hermès", "Bottega Veneta", "Loewe"], conversionRate: "2.8%" },
    { key: "Coffee & Cafe", brands: ["Blue Bottle", "% Arabica"], conversionRate: "5.1%" },
    { key: "Skincare", brands: ["Aesop", "Le Labo"], conversionRate: "3.9%" },
    { key: "D2C Apparel", brands: ["Allbirds", "Gymshark"], conversionRate: "4.8%" }
  ]);
  const [newIndustryKey, setNewIndustryKey] = useState("");

  // Handle template creation
  const handleAddTemplate = () => {
    if (!newTemplateName.trim()) return;
    const newTmpl = {
      id: `tmpl-custom-${Date.now()}`,
      name: newTemplateName.trim(),
      category: "Skincare",
      score: 95,
      isLocked: false
    };
    setTemplates(prev => [newTmpl, ...prev]);
    setNewTemplateName("");
    logAction(`Template Manager: Created new luxury layout [${newTmpl.name}]. Assigned Skincare sector.`);
  };

  // Handle template toggle lock
  const handleToggleLock = (id: string) => {
    setTemplates(prev => prev.map(tmpl => {
      if (tmpl.id === id) {
        logAction(`Template Manager: Toggled lock status of Layout [${tmpl.name}] to ${!tmpl.isLocked ? "LOCKED" : "UNLOCKED"}`);
        return { ...tmpl, isLocked: !tmpl.isLocked };
      }
      return tmpl;
    }));
  };

  // Launch crawl simulation
  const handleLaunchCrawl = () => {
    if (!crawlerUrl.trim()) return;
    setIsCrawling(true);
    setCrawlerLogs([]);
    setHarvestedBlocks([]);
    logAction(`Crawler Engine: Booting active scraper targeting https://${crawlerUrl}...`);

    const logs = [
      `Resolving hostname ${crawlerUrl} DNS server routes...`,
      `Established socket hook. Downloading index root (payload size 148kB)...`,
      "Parsing layout hierarchies matching standard grid selectors...",
      "Found image references & raw background styles. Initiating DNA Decoupler...",
      "Scanned 4 primary container blocks. Synthesizing visual indices completed."
    ];

    let logCounter = 0;
    const logTimer = setInterval(() => {
      if (logCounter < logs.length) {
        setCrawlerLogs(prev => [...prev, logs[logCounter]]);
        logCounter++;
      } else {
        clearInterval(logTimer);
        setIsCrawling(false);
        setHarvestedBlocks([
          { name: "Header Section: Monogram layout with narrow margins", visualWeight: "Low density (8% cover-weight)", entropy: 0.12 },
          { name: "Editorial Canvas: Large central portrait with floating text block", visualWeight: "Optimal negative space (68% breathing)", entropy: 0.04 },
          { name: "Catalog Grid Model: 3 asymmetrical columns displaying products", visualWeight: "Medium weight density", entropy: 0.35 },
          { name: "Footer Coordinates Address Block: Clean typewriter style text", visualWeight: "Low weight density", entropy: 0.08 }
        ]);
        logAction(`Crawler Engine: Processed https://${crawlerUrl} flawlessly. Decoded styling patterns cached.`);
      }
    }, 450);
  };

  return (
    <div id="premium-control-center" className="space-y-6">
      
      {/* Route Directory Simulator bar */}
      <div className="bg-[#0b0c10] border border-zinc-900 px-4 py-2.5 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">ACTIVE ROUTE DIRECTORY:</span>
          <span className="font-mono text-[10px] text-zinc-200 bg-[#16181f] px-2 py-0.5 rounded border border-zinc-850">
            /apps/template-control-center/{activeSubPath}
          </span>
        </div>
        <div className="flex bg-black p-0.5 rounded border border-zinc-900 text-[9.5px] font-mono select-none overflow-x-auto max-w-full">
          {[
            { id: "luxury-law-manager", label: "[1] Luxury Laws Engine" },
            { id: "dna-manager", label: "[2] DNA Adjuster" },
            { id: "template-manager", label: "[3] Layout Manager" },
            { id: "crawler-manager", label: "[4] URL Scraper" },
            { id: "template-scoring", label: "[5] Scoring Audits" },
            { id: "industry-manager", label: "[6] Sector Config" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveSubPath(tab.id as any);
                logAction(`Control Center: Opened path /apps/template-control-center/${tab.id}`);
              }}
              className={`px-3 py-1 rounded cursor-pointer transition whitespace-nowrap ${
                activeSubPath === tab.id 
                  ? "bg-zinc-805 text-amber-400 font-bold border border-zinc-800" 
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* RENDER VIEW: LUXURY LAW MANAGER */}
      {activeSubPath === "luxury-law-manager" && (
        <div className="bg-[#0d0e12] border border-zinc-900 rounded-xl p-6 text-left space-y-6">
          <div className="space-y-1.5 border-b border-zinc-900 pb-4">
            <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest font-black block flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              Luxury Laws & Spatial Safeguards Configuration
            </span>
            <h3 className="text-sm font-sans font-bold text-zinc-150 uppercase tracking-wide">
              PROGRAMMED DESIGN CONSTRAINTS (奢侈感克制律指标参数)
            </h3>
            <p className="text-[11px] text-zinc-440 font-light max-w-2xl leading-relaxed">
              Define the automated rules our aesthetic engine monitors. Any crawled visual inputs or user-designed templates that violate these rules representing low-end chatter or messy interfaces will be instantly corrected.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
            {/* Active Control Adjustments sliders */}
            <div className="space-y-5 bg-[#0a0b0e] p-5 rounded-lg border border-zinc-900/60">
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block font-bold">Rule Threshold Adjusters</span>
              
              {/* Minimal Padding constraint slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline text-xs font-mono">
                  <span className="text-zinc-400">1. Monastic Border Padding Constraint:</span>
                  <span className="text-amber-400 font-bold">{minPaddingPx}px</span>
                </div>
                <input 
                  type="range" 
                  min="80" 
                  max="160" 
                  value={minPaddingPx}
                  onChange={(e) => {
                    setMinPaddingPx(Number(e.target.value));
                    logAction(`Luxury Laws: Adjusted minimum monastic boundary margin to ${e.target.value}px`);
                  }}
                  className="w-full accent-amber-500 bg-zinc-900 h-1 rounded-sm appearance-none outline-none cursor-pointer"
                />
                <span className="text-[9.5px] text-zinc-550 italic block leading-normal">
                  * Law I: Content requires physical oxygen. Fall below standard will be repaired to protect focus.
                </span>
              </div>

              {/* Chromatical color constraint limits */}
              <div className="space-y-2 pt-2 border-t border-zinc-900/40">
                <div className="flex justify-between items-baseline text-xs font-mono">
                  <span className="text-zinc-400">2. Maximum Permissible Hue spectrum count:</span>
                  <span className="text-amber-400 font-bold">{maxColorCount} solid colors</span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="5" 
                  value={maxColorCount}
                  onChange={(e) => {
                    setMaxColorCount(Number(e.target.value));
                    logAction(`Luxury Laws: Set chromatical limits to ${e.target.value} hues`);
                  }}
                  className="w-full accent-amber-500 bg-zinc-900 h-1 rounded-sm appearance-none outline-none cursor-pointer"
                />
                <span className="text-[9.5px] text-zinc-555 italic block leading-normal">
                  * Law II: Saturated neon palettes violate modern publishing standards. Enforce sand, anthracite, and ivory tones first.
                </span>
              </div>

              {/* CTA limits */}
              <div className="space-y-2 pt-2 border-t border-zinc-900/40">
                <div className="flex justify-between items-baseline text-xs font-mono">
                  <span className="text-zinc-400">3. Maximum Floating CTA targets limit:</span>
                  <span className="text-amber-400 font-bold">{maxCtaLimit} anchor</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="3" 
                  value={maxCtaLimit}
                  onChange={(e) => {
                    setMaxCtaLimit(Number(e.target.value));
                    logAction(`Luxury Laws: Configured CTA solitaire capacity to ${e.target.value}`);
                  }}
                  className="w-full accent-amber-500 bg-zinc-900 h-1 rounded-sm appearance-none outline-none cursor-pointer"
                />
              </div>
            </div>

            {/* Geometry adjustments & compliance checklists */}
            <div className="space-y-4 bg-[#0a0b0e] p-5 rounded-lg border border-zinc-900/60 font-mono text-xs text-zinc-400">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest block font-bold">Rule Settings Boolean Flags</span>
              
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between p-2 rounded bg-black/40 border border-zinc-950">
                  <div className="space-y-0.5 text-left">
                    <span className="text-[11px] font-sans font-bold text-zinc-300">Suppress Linear Gradients</span>
                    <p className="text-[9.5px] text-zinc-500 leading-normal font-sans">Bans cheap web color blending completely.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={suppressGradientsRule} 
                    onChange={(e) => {
                      setSuppressGradientsRule(e.target.checked);
                      logAction(`Luxury Laws Set: Suppress Gradients set to ${e.target.checked}`);
                    }}
                    className="w-4 h-4 rounded text-amber-500 bg-zinc-900 border-zinc-950 focus:ring-amber-505 accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between p-2 rounded bg-black/40 border border-zinc-950">
                  <div className="space-y-0.5 text-left">
                    <span className="text-[11px] font-sans font-bold text-zinc-300 font-bold">Square Button Corner Rules</span>
                    <p className="text-[9.5px] text-zinc-500 leading-normal font-sans text-xs">Forbids round bubble-like pill shapes.</p>
                  </div>
                  <select 
                    value={buttonCornersMode}
                    onChange={(e) => {
                      setButtonCornersMode(e.target.value as any);
                      logAction(`Luxury Laws: Enforced custom button corner type to ${e.target.value}`);
                    }}
                    className="bg-[#121319] border border-zinc-850 p-1 px-2 text-[10.5px] hover:border-zinc-700 rounded text-zinc-300 outline-none"
                  >
                    <option value="none">Flat (0px Square)</option>
                    <option value="sm">Subtle (4px Curve)</option>
                    <option value="md">Combed (8px Segment)</option>
                  </select>
                </div>
              </div>

              <div className="bg-amber-950/15 border border-amber-900/20 rounded p-4 text-[10px] leading-relaxed text-amber-400 lowercase uppercase text-left space-y-1">
                <div className="flex items-center gap-1.5 font-bold mb-1 text-[8.5px] tracking-wider text-amber-500 font-mono">
                  <CloudLightning className="w-3.5 h-3.5 text-amber-400 animate-bounce" /> Luxury law engine active
                </div>
                * Our engine enforces visual quietude programmatically by rewriting CSS attributes to comply with Hermès & Celine design metrics.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RENDER VIEW: DNA ADJUSTER */}
      {activeSubPath === "dna-manager" && (
        <div className="bg-[#0d0e12] border border-zinc-900 rounded-xl p-6 text-left space-y-5">
          <div className="space-y-1 border-b border-zinc-900 pb-4">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block">Aesthetic Brand Configuration Panel</span>
            <h3 className="font-sans font-bold text-xs text-zinc-200 uppercase tracking-widest">
              DNA Brand Variables Database (高级感基因配置)
            </h3>
            <p className="text-[11px] text-zinc-440 font-light max-w-2xl leading-relaxed">
              Manually modify visual assets, colors and display face values for cached luxury reference lines. 
              These settings drive dynamic template rendering and direct cross-brand style mapping properties.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px] border-collapse">
              <thead>
                <tr className="border-b border-zinc-900 text-zinc-500 uppercase tracking-wider text-[9.5px]">
                  <th className="py-2.5 px-3">Reference Brand</th>
                  <th className="py-2.5 px-3">Display Typography</th>
                  <th className="py-2.5 px-3">Symmetric Padding</th>
                  <th className="py-2.5 px-3">Letter tracking</th>
                  <th className="py-2.5 px-3">Base Hue</th>
                  <th className="py-2.5 px-3 text-right">Settings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-950 text-zinc-300">
                {dnaProfiles.map((item, index) => (
                  <tr key={item.brand} className="hover:bg-zinc-950/40">
                    <td className="py-3 px-3 font-sans font-bold text-zinc-150">{item.brand}</td>
                    <td className="py-3 px-3 font-semibold text-zinc-400">
                      {activeDnaEditIndex === index ? (
                        <input 
                          type="text" 
                          value={item.displayFont} 
                          onChange={(e) => {
                            const updated = [...dnaProfiles];
                            updated[index].displayFont = e.target.value;
                            setDnaProfiles(updated);
                          }}
                          className="bg-black border border-zinc-805 rounded px-1.5 py-0.5 text-xs text-zinc-100 outline-none w-36 font-mono"
                        />
                      ) : (
                        item.displayFont
                      )}
                    </td>
                    <td className="py-3 px-3">
                      {activeDnaEditIndex === index ? (
                        <input 
                          type="text" 
                          value={item.spacing} 
                          onChange={(e) => {
                            const updated = [...dnaProfiles];
                            updated[index].spacing = e.target.value;
                            setDnaProfiles(updated);
                          }}
                          className="bg-black border border-zinc-805 rounded px-1.5 py-0.5 text-xs text-zinc-100 outline-none w-24 font-mono"
                        />
                      ) : (
                        item.spacing
                      )}
                    </td>
                    <td className="py-3 px-3">{item.lettersTracking}</td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full border border-zinc-850 block" style={{ backgroundColor: item.mainBg }} />
                        <span>{item.mainBg}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right select-none">
                      {activeDnaEditIndex === index ? (
                        <button
                          onClick={() => {
                            setActiveDnaEditIndex(null);
                            logAction(`DNA Manager: Corrected details for reference brand blueprint: ${item.brand}`);
                          }}
                          className="px-2 py-1 bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 font-bold rounded text-[9px] cursor-pointer"
                        >
                          LOCK STATE
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setActiveDnaEditIndex(index);
                            logAction(`DNA Manager: Editing visual assets variables for ${item.brand}`);
                          }}
                          className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-850 hover:text-zinc-100 text-zinc-400 font-semibold rounded text-[9.5px] cursor-pointer"
                        >
                          EDIT
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* RENDER VIEW: TEMPLATE MANAGER */}
      {activeSubPath === "template-manager" && (
        <div className="bg-[#0d0e12] border border-zinc-900 rounded-xl p-6 text-left space-y-6">
          <div className="space-y-1 border-b border-zinc-900 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-zinc-550 block">Active Layout Core Allocations</span>
              <h3 className="font-sans font-bold text-xs text-zinc-200 uppercase tracking-widest">
                Template Warehouse Catalog Manager (模板资产库)
              </h3>
            </div>
            
            {/* Quick adding container input */}
            <div className="flex gap-2 font-mono text-[10.5px]">
              <input 
                type="text" 
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
                placeholder="New premium template title..."
                className="bg-black/40 border border-zinc-850 focus:border-amber-500 rounded px-2.5 py-1 text-xs text-zinc-100 outline-none w-48 font-sans"
              />
              <button
                onClick={handleAddTemplate}
                className="px-3.5 py-1 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs font-sans rounded cursor-pointer transition select-none flex items-center gap-1 leading-none"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Add Layout
              </button>
            </div>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {templates.map((tmpl) => (
              <div key={tmpl.id} className="bg-black/40 border border-zinc-950 hover:border-zinc-900 rounded-lg p-4 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-sans font-black text-sm text-zinc-200 leading-tight">{tmpl.name}</span>
                    <span className="text-[8px] bg-[#121318] text-zinc-500 px-1.5 py-0.2 rounded border border-zinc-900 uppercase">
                      {tmpl.id}
                    </span>
                  </div>
                  <div className="text-[10px] text-zinc-500 font-sans font-light flex items-center gap-2">
                    <span>Category segment: <strong className="text-zinc-400 font-medium">{tmpl.category}</strong></span>
                    <span>•</span>
                    <span className="text-amber-500 font-bold">Standard score: {tmpl.score}/100</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 select-none">
                  <button
                    onClick={() => handleToggleLock(tmpl.id)}
                    className={`px-3 py-1.5 rounded text-[10.5px] font-sans font-semibold border flex items-center gap-1 cursor-pointer transition uppercase ${
                      tmpl.isLocked 
                        ? "bg-red-955 text-red-400 border-red-900/35" 
                        : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:bg-zinc-850"
                    }`}
                  >
                    {tmpl.isLocked ? (
                      <>
                        <Lock className="w-3 h-3" />
                        <span>FROZEN (冻结)</span>
                      </>
                    ) : (
                      <>
                        <Unlock className="w-3.5 h-3.5" />
                        <span>ACTIVE (发布)</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setTemplates(prev => prev.filter(t => t.id !== tmpl.id));
                      logAction(`Template Manager: Aborted template model: ${tmpl.name}`);
                    }}
                    className="p-1.5 rounded bg-zinc-900/60 border border-zinc-950 text-zinc-500 hover:text-red-400 hover:border-red-900/25 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RENDER VIEW: SCRAPER CRAWLER PLAYGROUND */}
      {activeSubPath === "crawler-manager" && (
        <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 text-left space-y-6">
          <div className="space-y-1.5 border-b border-zinc-900 pb-4">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-amber-500" /> Auto-Harvesting crawling subsystem
            </span>
            <h3 className="font-sans font-black text-xs text-zinc-200 uppercase tracking-widest">
              Commercial Site Scraper & DNA Extractor Playground (智能采集测试)
            </h3>
            <p className="text-[11px] text-zinc-450 font-light leading-relaxed max-w-xl">
              Type in reference fashion domains (e.g. <code>zara.com</code>, <code>frama.dk</code>) to simulate our background crawler parsing structural elements and analyzing their empty space values.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Scraper controls and inputs */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-widest text-zinc-405 block">Host URL to Crawl:</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={crawlerUrl}
                    onChange={(e) => setCrawlerUrl(e.target.value)}
                    placeholder="E.g. celine.com"
                    className="flex-1 bg-black/40 border border-zinc-850 focus:border-amber-500 rounded px-2.5 py-1.5 text-xs text-zinc-100 outline-none font-mono"
                  />
                  <button
                    onClick={handleLaunchCrawl}
                    disabled={isCrawling}
                    className="bg-amber-500 disabled:opacity-50 text-black px-4 py-2 font-bold text-xs font-sans rounded cursor-pointer select-none h-9 flex items-center justify-center gap-1 leading-none shadow-md shrink-0"
                  >
                    {isCrawling ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                    Scrape Site
                  </button>
                </div>
              </div>

              {/* Crawl logs real-time monitor panel */}
              <div className="bg-black/60 p-4 rounded-lg border border-zinc-950 font-mono text-[9.5px] leading-relaxed select-none h-[180px] overflow-y-auto space-y-1 text-zinc-500 select-none">
                <span className="text-zinc-550 block font-black border-b border-zinc-950 pb-1 mb-1.5 uppercase text-[8.5px] tracking-wider">CRAWLING SHELL TERMINAL ENGINE LOGS</span>
                {crawlerLogs.map((logStr, i) => (
                  <div key={i} className="flex gap-2 items-start text-xs font-light">
                    <span className="text-zinc-650 shrink-0">[{i + 1}]</span>
                    <span className="text-zinc-400 leading-normal">{logStr}</span>
                  </div>
                ))}
                {crawlerLogs.length === 0 && (
                  <div className="text-zinc-600 block pt-12 text-center uppercase">Awaiting scraper activation loop...</div>
                )}
              </div>
            </div>

            {/* Scanned sections harvested blocks block */}
            <div className="space-y-4 font-mono text-xs text-zinc-400">
              <span className="text-[9px] text-zinc-550 block font-bold uppercase tracking-widest">Harvested layout elements detected</span>
              
              <div className="space-y-2 bg-black/30 p-4 border border-zinc-950 rounded-lg h-[210px] overflow-y-auto select-none">
                {harvestedBlocks.map((block) => (
                  <div key={block.name} className="border-b border-zinc-950 pb-2 mb-2 flex flex-col space-y-1 text-left">
                    <span className="text-zinc-200 font-sans font-semibold leading-none">{block.name}</span>
                    <div className="flex justify-between font-mono text-[9px] text-zinc-500 uppercase pt-0.5">
                      <span>Density details: {block.visualWeight}</span>
                      <span className="text-amber-500 font-bold">Variance: {block.entropy}</span>
                    </div>
                  </div>
                ))}

                {harvestedBlocks.length === 0 && (
                  <div className="text-zinc-650 uppercase block text-center pt-16">No harvested sections matching cache directory definitions.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RENDER VIEW: SCRIPTS SCORING AUDIT */}
      {activeSubPath === "template-scoring" && (
        <div className="bg-[#0c0d11] border border-zinc-900 rounded-xl p-6 text-left space-y-6">
          <div className="space-y-1.5 border-b border-zinc-900 pb-4">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-black block flex items-center gap-1">
              <BarChart2 className="w-3.5 h-3.5 text-amber-500" />
              Comprehensive Layout Audit Scores
            </span>
            <h3 className="font-sans font-black text-xs text-zinc-200 uppercase tracking-widest">
              Template scoring Engine Metrics (高级感量化评分)
            </h3>
            <p className="text-[11.5px] text-zinc-450 leading-relaxed max-w-xl font-light font-sans">
              Visualize the 4 essential commerce performance values verified programmatically by the DNA engine across current lookbook releases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
            {[
              { label: "Luxury Index (质感度)", value: 99, color: "text-amber-400", bg: "bg-amber-955/20 border-amber-900/30", details: "Measures spacing intervals ratio & layout deceleration boundaries." },
              { label: "Commerce Rating (多品支持)", value: 94, color: "text-zinc-200", bg: "bg-zinc-900/50 border-zinc-850", details: "Tracks asymmetrical grid product columns support checks." },
              { label: "Minimalist Empty Space", value: 96, color: "text-zinc-200", bg: "bg-zinc-900/50 border-zinc-850", details: "Ensures void ratio doesn't collapse below the 55% constraint." },
              { label: "Conversion Index (转化率)", value: 98, color: "text-emerald-400", bg: "bg-emerald-955/20 border-emerald-900/30", details: "Audits checkouts button visibility and monogram entries." }
            ].map((metric) => (
              <div key={metric.label} className={`rounded-xl p-5 space-y-3 border flex flex-col justify-between ${metric.bg}`}>
                <div className="space-y-1 text-left">
                  <span className="font-sans font-bold text-xs text-zinc-300 block leading-tight">{metric.label}</span>
                  <p className="text-[10px] text-zinc-505 leading-relaxed font-sans font-light">{metric.details}</p>
                </div>
                
                {/* SVG Radial percentage visualization */}
                <div className="flex items-center gap-4 pt-2">
                  <div className="w-12 h-12 relative flex items-center justify-center shrink-0">
                    <svg className="w-12 h-12 transform -rotate-90">
                      <circle cx="24" cy="24" r="20" stroke="#1d2024" strokeWidth="3" fill="transparent" />
                      <circle cx="24" cy="24" r="20" stroke="#e0a96d" strokeWidth="3.5" fill="transparent" strokeDasharray="125" strokeDashoffset={125 - (1.25 * metric.value)} />
                    </svg>
                    <span className="absolute font-mono text-[9px] text-zinc-200 font-bold">{metric.value}%</span>
                  </div>
                  <span className="font-mono text-[9px] text-zinc-440 uppercase">AESTHETIC VERIFIED SECURITY</span>
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic Scoring Simulator Slider block */}
          <div className="p-4 rounded-lg bg-black/40 border border-zinc-950 font-mono text-xs text-zinc-400 text-left space-y-3">
            <span className="text-[9px] text-zinc-500 block uppercase font-black">Scoring Rule Explanation</span>
            <p className="text-[11px] font-sans font-light leading-relaxed">
              If a template injects multiple flashing stickers, has shallow vertical voids under 100px, or configures more than 3 competing call-to-action targets, the visual index drops immediately to "Slop". Enforcing the Luxury Laws rules raises the design criteria instantly.
            </p>
          </div>
        </div>
      )}

      {/* RENDER VIEW: INDUSTRIES CONFIG */}
      {activeSubPath === "industry-manager" && (
        <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 text-left space-y-6">
          <div className="space-y-1.5 border-b border-zinc-900 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-zinc-550 block">Commerce Sectors Settings</span>
              <h3 className="font-sans font-black text-xs text-zinc-200 uppercase tracking-widest">
                Sector Categories list Manager (行业参数池)
              </h3>
            </div>

            {/* Config quick adding */}
            <div className="flex gap-2 font-mono text-[10px]">
              <input 
                type="text" 
                value={newIndustryKey}
                onChange={(e) => setNewIndustryKey(e.target.value)}
                placeholder="E.g. Luxury Skincare..."
                className="bg-black border border-zinc-850 focus:border-amber-505 rounded px-2.5 py-1 text-xs text-zinc-100 outline-none font-sans w-36"
              />
              <button
                onClick={() => {
                  if (!newIndustryKey.trim()) return;
                  setIndustries(prev => [...prev, { key: newIndustryKey.trim(), brands: ["Aesop", "Le Labo"], conversionRate: "4.0%" }]);
                  setNewIndustryKey("");
                  logAction(`Industry Manager: Registered custom fashion sector segment: ${newIndustryKey}`);
                }}
                className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-black font-bold font-sans rounded cursor-pointer leading-none flex items-center gap-1"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Add Segment
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
            {industries.map((sec) => (
              <div key={sec.key} className="bg-black/40 border border-zinc-950 p-4 rounded-lg text-left flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <span className="text-zinc-[400] font-sans font-black tracking-wide block uppercase text-zinc-200">{sec.key}</span>
                  <span className="text-[9.5px] text-zinc-550 block">Conversion rates metric: {sec.conversionRate}</span>
                </div>

                <div className="pt-2 border-t border-zinc-905 flex justify-between items-center text-[10px] text-zinc-500 uppercase">
                  <span>Brands: {sec.brands.join(", ")}</span>
                  <button
                    onClick={() => {
                      setIndustries(prev => prev.filter(i => i.key !== sec.key));
                      logAction(`Industry Manager: De-registered custom sector segment: ${sec.key}`);
                    }}
                    className="p-1 rounded bg-zinc-900 border border-zinc-950 text-zinc-400 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
