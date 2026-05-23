import React, { useState, useMemo } from "react";
import { 
  Search, Sliders, ChevronDown, Bookmark, ExternalLink, 
  ArrowLeft, Monitor, Tablet, Smartphone, Check, Eye, Layout, 
  Sparkles, SlidersHorizontal, Lock, ArrowRight, Save, Mic, 
  CornerDownLeft, RefreshCw, Send, Code, Play, CheckCircle, 
  FileText, Copy, Heart, User, Sparkling
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Curated White-themed High-End Templates matching the v0 layout style
export interface CuratedTemplate {
  id: string;
  title: string;
  brandStyle: string;
  author: string;
  avatar: string;
  likes: string;
  views: string;
  initial: string;
  category: "Apps and Games" | "Landing Pages" | "Components" | "Dashboards";
  coverImage: string;
  badge: "Premium" | "Curated" | "Verified" | "New" | "Popular";
  hero: {
    title: string;
    slogan: string;
    quote: string;
    subtext: string;
    primaryCta: string;
  };
  products: Array<{
    id: string;
    refCode: string;
    title: string;
    description: string;
    price: string;
    tag: string;
  }>;
  story: {
    concept: string;
    theme: string;
    details: string;
    trigger: string;
    heritage: string;
  };
  footer: {
    tagline: string;
    coordinates: string;
    copyright: string;
  };
  bgColor: string;
  textColor: string;
  accentColor: string;
  fontDisplay: string;
}

const BOUTIQUE_TEMPLATES: CuratedTemplate[] = [
  {
    id: "nano-banana",
    title: "Nano Banana Pro Playground",
    brandStyle: "Minimal Creative Lab",
    author: "Jordan K.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    likes: "651",
    views: "5.9K",
    initial: "NB",
    category: "Apps and Games",
    coverImage: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    hero: {
      title: "Playground of Pure Thought",
      slogan: "Interactive Physical Friction",
      quote: "“Ideas need room to slide. This sandbox strips secondary noise so you focus strictly on physical interactive layouts.”",
      subtext: "Designed with clean off-white chalkboards, absolute spatial typography, and responsive micro-adjustors helper grids.",
      primaryCta: "INITIALIZE PLAYGROUND"
    },
    products: [
      { id: "nb1", refCode: "REF-NBP-01", title: "Dynamic Kinetic Spring", description: "Smooth acceleration triggers, raw gesture canvas hooks, physical weight representation guidelines.", price: "Free Component", tag: "Hot Sandbox" },
      { id: "nb2", refCode: "REF-NBP-02", title: "Raw Canvas Layout Guide", description: "Minimal guidelines assisting coordinate adjustments without introducing bulky layout sidebars.", price: "$12 Archive", tag: "Popular Cut" }
    ],
    story: {
      concept: "Frictionless Design Acceleration",
      theme: "Oatmeal physical panels, matte bone borders, high contrast mono status labels.",
      details: "No colorful promo details. Pure canvas engineering structure designed to let modern products sit cleanly.",
      trigger: "Uncoated sketchbooks, soft morning light, fresh charcoal sketch leads.",
      heritage: "EST. 2026 • STOCKHOLM LABS"
    },
    footer: {
      tagline: "Unrefined structural blueprints for developers.",
      coordinates: "Stockholm • 59.3293° N, 18.0686° E",
      copyright: "© 2026 NANO BANANA LABS. RIGHTS DISPOSED."
    },
    bgColor: "#FFFFFF",
    textColor: "#121212",
    accentColor: "#DEE2E6",
    fontDisplay: "font-mono"
  },
  {
    id: "brillance-saas",
    title: "Brillance SaaS Landing Page",
    brandStyle: "Contemporary High-Contrast",
    author: "Elena M.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    likes: "1.9K",
    views: "13K",
    initial: "B",
    category: "Landing Pages",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    badge: "Popular",
    hero: {
      title: "Effortless custom contract billing by Brillance",
      slogan: "SaaS Deceleration Paradigm",
      quote: "“Streamline your complex billing pipelines with seamless, invisible automation tailored for premium teams.”",
      subtext: "No colorful visual noise. Just crisp black ink, highly-spaced table elements, and direct functional interactions.",
      primaryCta: "START FOR FREE"
    },
    products: [
      { id: "bs1", refCode: "REF-BRL-01", title: "Standard Micro-Billing Engine", description: "Provides automated instant triggers to invoice international partners without structural friction.", price: "$89/mo Core", tag: "Select Tier" },
      { id: "bs2", refCode: "REF-BRL-02", title: "Enterprise Customization Suite", description: "Bespoke ledger variables designed to comply with high-end financial registry criteria globally.", price: "$299/mo Premium", tag: "Strict Allocation" }
    ],
    story: {
      concept: "Invisible Enterprise Accounting",
      theme: "Pristine white spaces, slate gray lines, thin rounded cells, strict layout symmetry.",
      details: "Our interfaces run without colorful gradients. We make financial operations look as clean as premium design monographs.",
      trigger: "Structured typewriter keys, thick linen envelopes, cold steel table rims.",
      heritage: "EST. 2024 • SAN FRANCISCO / MILAN"
    },
    footer: {
      tagline: "Highly compliant billing systems for strict aesthetics.",
      coordinates: "New York • 40.7128° N, 74.0060° W",
      copyright: "© 2026 BRILLANCE SOFTWARE AG. ALL RIGHTS RESERVED."
    },
    bgColor: "#FCFCFB",
    textColor: "#111111",
    accentColor: "#E2E8F0",
    fontDisplay: "font-sans-display"
  },
  {
    id: "parisian-minimal",
    title: "Parisian Minimal Brand Store",
    brandStyle: "Hermès Heritage Vibe",
    author: "Adèle C.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    likes: "2.4K",
    views: "15K",
    initial: "H",
    category: "Landing Pages",
    coverImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    hero: {
      title: "The Art of Slow Living",
      slogan: "Saddle-Stitched Elegance",
      quote: "“True luxury is felt in silent shapes, spacious cotton weaves, and generations of absolute focus.”",
      subtext: "Honoring classical Parisian lines. Structured collar cuts paired with custom hand-draped silhouettes, using heavyweight biological organic linen.",
      primaryCta: "REQUEST BESPOKE WARDROBE"
    },
    products: [
      { id: "p1", refCode: "REF-HMS-01", title: "Matte Grain Trench Wrap", description: "Vegetable tanned linen thread accents, classic folded storm flaps, deep structured shoulder slots.", price: "¥18,400 CNY", tag: "Limited Archive" },
      { id: "p2", refCode: "REF-HMS-02", title: "Hand-Rolled Silk Scarf", description: "Original print block artwork illustrating classic French horse riding reins, delicate hand-stitched borders.", price: "¥4,200 CNY", tag: "Few Remaining" }
    ],
    story: {
      concept: "Timeless Parisian Deceleration",
      theme: "Classic beeswax scents, hand-polished horn button accents, and spacious empty margins.",
      details: "Each piece is cut inside historical Paris workshop grids, allowing full fiber relaxation before finalizing seams.",
      trigger: "Warm organic wax, raw cedarwood oils, and premium heavy cardboard packing layers.",
      heritage: "EST. 1837 • PARIS, FRANCE"
    },
    footer: {
      tagline: "Generational silence for modern movement.",
      coordinates: "Paris, France • 48.8566° N, 2.3522° E",
      copyright: "© 2026 HERMÈS WORKSHOP ARCHIVES. ALL RIGHTS RETAINED."
    },
    bgColor: "#FAF9F6",
    textColor: "#121212",
    accentColor: "#E07A5F",
    fontDisplay: "font-serif"
  },
  {
    id: "kyoto-coffee",
    title: "Kyoto Coffee Clean Rituals",
    brandStyle: "Blue Bottle Clean Mind",
    author: "Kenji Y.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    likes: "1.2K",
    views: "8K",
    initial: "BB",
    category: "Components",
    coverImage: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
    badge: "Curated",
    hero: {
      title: "A Study in Solid Ceramics",
      slogan: "Kyoto Clean Timber Joints",
      quote: "“We slowly drip pure vertical mountain spring water over freshly-milled organic beans to honor stillness.”",
      subtext: "Designed with clean lime-washed concrete benches, absolute spatial empty gaps, and custom pouring rigs.",
      primaryCta: "BROWSE TODAY'S ROASTS"
    },
    products: [
      { id: "p3", refCode: "REF-BBC-01", title: "Single-Origin Kyoto Roast", description: "Harvested at high-altitudes of honey process organic micro-lots. Gentle berry notes, jasmine flowers, clean cedar syrups.", price: "$28 USD", tag: "Roasted Yesterday" },
      { id: "p4", refCode: "REF-BBC-02", title: "Porcelain Pouring Carafe", description: "Handcrafted inside historic Kyoto kilns. Optimized neck curve to maintain ideal water kinetic speeds.", price: "$85 USD", tag: "Select Stock" }
    ],
    story: {
      concept: "Sensory Awareness & Empty Tables",
      theme: "Warm Japanese oak wood details, raw volcanic stone slabs, and minimal graphic accents.",
      details: "We brew precisely at 92 degrees Celsius using hand-tapered organic paper shields to extract premium clean profiles.",
      trigger: "Steamed oat crop, freshly cracked dark shells, damp limestone morning steps.",
      heritage: "EST. 2002 • OAKLAND / KYOTO"
    },
    footer: {
      tagline: "Slow-roasted liquids for quiet observation.",
      coordinates: "Kyoto, Japan • 35.0116° N, 135.7681° E",
      copyright: "© 2026 BLUE BOTTLE COFFEE GLOBAL. ALL RIGHTS RESERVED."
    },
    bgColor: "#FAF9F5",
    textColor: "#2B2A27",
    accentColor: "#00A0DD",
    fontDisplay: "font-sans-display"
  },
  {
    id: "3d-gallery",
    title: "3D Gallery Photography Template",
    brandStyle: "Oversized Brutalist Lookbook",
    author: "Hiroshi T.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    likes: "783",
    views: "3K",
    initial: "G",
    category: "Components",
    coverImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    badge: "New",
    hero: {
      title: "I create; therefore I am",
      slogan: "Optical Precision Framework",
      quote: "“Photography isn't capturing frames. It's organizing visual light tension to challenge standard structures.”",
      subtext: "Oversized bold display typography, monochrome background layers, and heavy block outlines.",
      primaryCta: "VIEW PHOTOGRAPHY ARCHIVE"
    },
    products: [
      { id: "g1", refCode: "REF-PHO-01", title: "Linen Fine-Art Print (A2)", description: "Heavyweight 310gsm archival cotton rag, fine pigment oil inks, signed and uniquely numbered on back.", price: "$145 USD", tag: "Rigid Shipping" },
      { id: "g2", refCode: "REF-PHO-02", title: "Monograph: Visual Friction Vol. 1", description: "240 pages of architectural shadows and raw raw urban facades captured inside Tokyo morning grids.", price: "$65 USD", tag: "Strict Allocation" }
    ],
    story: {
      concept: "Structured Lens Perspective",
      theme: "Raw dark asphalt contrasts paired with blinding museum white gallery walls.",
      details: "No decorative graphic details or border curves. Only layout coordinates in their rawest geometric state.",
      trigger: "Dry developer solution, heavy glass lens weight, concrete dark basements.",
      heritage: "EST. 2021 • SHIBUYA / TOKYO"
    },
    footer: {
      tagline: "We organize photons to challenge standard perception.",
      coordinates: "Kyoto, Japan • 35.0116° N, 135.7681° E",
      copyright: "© 2026 HIROSHI PHOTOGRAPHY RESEARCH. ALL REPRODUCTION PREVENTED."
    },
    bgColor: "#FFFFFF",
    textColor: "#1C1C1E",
    accentColor: "#111111",
    fontDisplay: "font-display"
  },
  {
    id: "quiet-luxury",
    title: "The Row Atelier Restraint",
    brandStyle: "Monastic Luxury",
    author: "Zoe L.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    likes: "4.5K",
    views: "24K",
    initial: "R",
    category: "Landing Pages",
    coverImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    badge: "New",
    hero: {
      title: "Monastic Sophistication",
      slogan: "Absolute Structural Restraint",
      quote: "“No visible brand logo, zero superficial decorations. Pure cashmere and flowing double-faced silk.”",
      subtext: "Designed in New York for the selective few who understand luxury as heavy textile volume and calm neutral sands.",
      primaryCta: "RESERVE PRIVATE PREVIEW"
    },
    products: [
      { id: "p7", refCode: "REF-ROW-01", title: "Double-Faced Cashmere Cape", description: "Exquisite handmade stitch-free edges. Absolute featherweight warmth, beautiful loose fluid flow.", price: "$3,600 USD", tag: "Private Registry Only" },
      { id: "p8", refCode: "REF-ROW-02", title: "Pleated Silk Lounge Pajama", description: "Pure heavyweight mulberry silk satin. Structured collars paired with relaxed side slits.", price: "$1,850 USD", tag: "Bespoke Cut" }
    ],
    story: {
      concept: "The Quiet Absolute",
      theme: "Soft oatmeal tones, unpolished raw sand stones, fluid silhouettes catching subtle window drafts.",
      details: "Crafted strictly without exterior branding markers. Attention is focused entirely on the premium thread weave.",
      trigger: "Pure cashmere dust, clean limestone concrete, high letterpress linen sheets.",
      heritage: "EST. 2006 • NEW YORK, USA"
    },
    footer: {
      tagline: "Silent garments for modern presence.",
      coordinates: "New York, USA • 40.7128° N, 74.0060° W",
      copyright: "© 2026 THE ROW ATELIER. REGISTERED PARTNERS."
    },
    bgColor: "#FAF9F6",
    textColor: "#222222",
    accentColor: "#8B7E66",
    fontDisplay: "font-serif"
  },
  {
    id: "simplicity-apothecary",
    title: "Aesop Simplicity Formulation",
    brandStyle: "Aesthetic Clean Botanic",
    author: "Marcus W.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    likes: "3.2K",
    views: "19K",
    initial: "A",
    category: "Dashboards",
    coverImage: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
    badge: "Verified",
    hero: {
      title: "Botanical Formulation Suites",
      slogan: "Apothecary Restorative Curation",
      quote: "“Formulating certified skin-loving herbal distillations inside signature amber glass to resist seasonal fluctuations.”",
      subtext: "Each bottle is transparently sourced. We formulate with strict herbal components to bring absolute balance.",
      primaryCta: "EXPLORE SKIN FORMULATOR"
    },
    products: [
      { id: "p9", refCode: "REF-AES-01", title: "Resurrection Aromatique Hand Balm", description: "Enriched with sweet mandarin rinds, rosemary leaves, cedar bark oils. Intensely hydrating organic cream texture.", price: "$38 USD", tag: "Most Desired" },
      { id: "p10", refCode: "REF-AES-02", title: "Parsley Seed Facial Serum", description: "High-dose vitamin defense layer with white parsley seed extract. Absorbs cleanly under morning moisturizers.", price: "$85 USD", tag: "Verified Clean" }
    ],
    story: {
      concept: "Monodose Botanical Cleanliness",
      theme: "Aunt-classic amber vessels sitting cleanly on raw stone slabs beneath soft laboratory warm track lighting.",
      details: "No colorful promo decals. Just pure handwritten latin ingredients, designed in Melbourne with ultimate respect.",
      trigger: "Sweet lavender stems, orange zests, cold dark granite damp countertops.",
      heritage: "EST. 1987 • MELBOURNE, AUSTRALIA"
    },
    footer: {
      tagline: "Certified apothecary formulations for skin and soul.",
      coordinates: "Melbourne, Australia • 37.8136° S, 144.9631° E",
      copyright: "© 2026 AESOP COSMETICS LABS. ALL REPRODUCTION PREVENTED."
    },
    bgColor: "#FAF9F5",
    textColor: "#3C3530",
    accentColor: "#7A8275",
    fontDisplay: "font-sans-display"
  },
  {
    id: "la-maison",
    title: "Jacquemus Provence Accents",
    brandStyle: "Sun-Bleached Warm Clay",
    author: "Baptiste R.",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=150&q=80",
    likes: "1.7K",
    views: "11K",
    initial: "J",
    category: "Landing Pages",
    coverImage: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    hero: {
      title: "The Provence Palette",
      slogan: "Sun-Bleached Geometric Silhouettes",
      quote: "“Capturing French clay tiles, hot linen beach umbrellas, and rich gold brass logo hardware details.”",
      subtext: "Exquisite asymmetrical silhouettes, natural fine grain calfskin hides, and simple playful lines.",
      primaryCta: "DISCOVER THE HANDBAGS"
    },
    products: [
      { id: "p11", refCode: "REF-JAC-01", title: "Chiquito Top Handle Pochette", description: "Iconic structured micro-bag. Stiff circular handle, gold brand lettering plaque, long adjustable matching shoulder belt.", price: "$680 USD", tag: "Season Best" },
      { id: "p12", refCode: "REF-JAC-02", title: "Provence Canvas Beach Tote", description: "Durable woven cotton flax, thick leather handles, interior zippered keys compartment. Elegant seaside companion.", price: "$490 USD", tag: "New Release" }
    ],
    story: {
      concept: "Sun-Drenched Southern Luxury",
      theme: "Southern France sand tiles, dry stalks, warm terracotta plates, and playfulness within clean boundaries.",
      details: "Each carryall represents French architectural simplicity. Balanced geometry is made for effortless afternoon cafes.",
      trigger: "Dry summer wheat stalks, sun-bleached sand grain, natural wax finish.",
      heritage: "EST. 2009 • SALON-DE-PROVENCE, FRANCE"
    },
    footer: {
      tagline: "Sunlit geometric objects for effortless presence.",
      coordinates: "Provence, France • 43.6300° N, 5.0970° E",
      copyright: "© 2026 JACQUEMUS ATELIER ARCHIVE. REGISTERED WORLDWIDE."
    },
    bgColor: "#F8F6F0",
    textColor: "#4E3E2F",
    accentColor: "#9C6644",
    fontDisplay: "font-serif"
  }
];

// v0 Style Quick Starter Pills
const QUICK_PROMPT_PILLS = [
  { text: "Paris Minimal Boutique Store", icon: "🗼", prompt: "Build a Paris Minimal brand storefront for an archival linen atelier with slow living quotes, earthy matte tones, and spacious editorial layout margins." },
  { text: "Single-Origin Kyoto Coffee rituals", icon: "☕", prompt: "Create a Kyoto Coffee landing page styled with clean lime-washed concrete colors, Japanese timber joints concepts, and slow pour-over kinetics." },
  { text: "Apothecary Skin Balms layout", icon: "🌿", prompt: "Design an apothecary formulation suite matching Aesop amber bottles, latin ingredients labels on raw stone, and clean botanical layout details." },
  { text: "Brutalist Monochrome Photographic grid", icon: "📸", prompt: "Build a brutalist high-contrast typography lookbook portfolio for an architectural photographer featuring heavy black outlines and asymmetrical photo rows." }
];

const CAT_TABS = [
  "All Projects",
  "Landing Pages",
  "Apps and Games",
  "Components",
  "Dashboards"
];

interface TemplateStorefrontProps {
  logAction: (msg: string) => void;
}

export default function TemplateStorefront({ logAction }: TemplateStorefrontProps) {
  // Core generator state
  const [activeTab, setActiveTab] = useState<string>("All Projects");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [promptInput, setPromptInput] = useState<string>("");
  const [modelDropdown, setModelDropdown] = useState<string>("v0 Max");
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState<"Newest" | "Popular" | "Name">("Popular");

  // Dynamic sandbox code compilation & generation simulators
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilationProgress, setCompilationProgress] = useState(0);
  const [compilationStatus, setCompilationStatus] = useState("");

  // Favorites library state
  const [favorites, setFavorites] = useState<string[]>(["nano-banana", "parisian-minimal", "kyoto-coffee"]);

  // Active Template Previewing & Customizing States
  const [selectedTemplate, setSelectedTemplate] = useState<CuratedTemplate | null>(null);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [activePreviewSection, setActivePreviewSection] = useState<"hero" | "products" | "story" | "footer">("hero");
  const [previewTab, setPreviewTab] = useState<"ui" | "code">("ui");

  // Customization Form State (live values updating inside the iframe representation)
  const [customTitle, setCustomTitle] = useState("");
  const [customSlogan, setCustomSlogan] = useState("");
  const [customAccent, setCustomAccent] = useState("");
  const [customScale, setCustomScale] = useState<"default" | "oversized" | "condensed">("default");
  const [monogramText, setMonogramText] = useState<string>("");
  const [isSaved, setIsSaved] = useState<boolean>(false);

  // Edit Prompt State for the Side-by-side editor chat AI tool
  const [aiEditorPrompt, setAiEditorPrompt] = useState("");
  const [editorHistory, setEditorHistory] = useState<Array<{ sender: "user" | "v0", text: string }>>([
    { sender: "v0", text: "Successfully initialized premium template code blocks! Input instructions here to dynamically refine layout proportions, typography, margins, or color moods via AI simulation." }
  ]);

  // Toggle Favorite Action
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => {
      if (prev.includes(id)) {
        logAction(`Storefront: Removed project template '${id}' from storage.`);
        return prev.filter(item => item !== id);
      } else {
        logAction(`Storefront: Saved project template '${id}' to collection.`);
        return [...prev, id];
      }
    });
  };

  // Live prompt submission - Simulates v0 generating code
  const handleGeneratePrompt = (customPromptText?: string) => {
    const targetPrompt = customPromptText || promptInput;
    if (!targetPrompt.trim()) return;

    logAction(`Storefront: Dispatched prompt code parsing cycle: "${targetPrompt}"`);
    setPromptInput("");
    setIsCompiling(true);
    setCompilationProgress(5);
    setCompilationStatus("Initializing AI Generation Context...");

    // Simulated staggered compilation states
    const steps = [
      { progress: 20, msg: "Parsing design guidelines and layout variables..." },
      { progress: 45, msg: "Synthesizing minimal light component architecture..." },
      { progress: 70, msg: "Applying elite margins and typography ratios..." },
      { progress: 95, msg: "Compiling standalone React application code module..." },
      { progress: 100, msg: "Build completed successfully!" }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setCompilationProgress(step.progress);
        setCompilationStatus(step.msg);
        if (step.progress === 100) {
          setTimeout(() => {
            setIsCompiling(false);
            // Dynamic routing based on prompt keywords to load a preview instantly
            const lowerPrompt = targetPrompt.toLowerCase();
            let templateToLoad = BOUTIQUE_TEMPLATES[0]; // default Nano Banana
            if (lowerPrompt.includes("kyoto") || lowerPrompt.includes("coffee")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "kyoto-coffee") || BOUTIQUE_TEMPLATES[3];
            } else if (lowerPrompt.includes("paris") || lowerPrompt.includes("wardrobe") || lowerPrompt.includes("hermes") || lowerPrompt.includes("living")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "parisian-minimal") || BOUTIQUE_TEMPLATES[2];
            } else if (lowerPrompt.includes("apothecary") || lowerPrompt.includes("aesop") || lowerPrompt.includes("balm") || lowerPrompt.includes("skin")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "simplicity-apothecary") || BOUTIQUE_TEMPLATES[6];
            } else if (lowerPrompt.includes("brutalist") || lowerPrompt.includes("photography") || lowerPrompt.includes("lens") || lowerPrompt.includes("gallery")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "3d-gallery") || BOUTIQUE_TEMPLATES[4];
            } else if (lowerPrompt.includes("saas") || lowerPrompt.includes("bill") || lowerPrompt.includes("brillance")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "brillance-saas") || BOUTIQUE_TEMPLATES[1];
            }
            handleOpenPreview(templateToLoad);
            addEditorSystemAlert(`AI generated a luxury layout customized according to: "${targetPrompt}". Applied "${templateToLoad.title}" frame blueprint variables.`);
          }, 600);
        }
      }, (idx + 1) * 600);
    });
  };

  const addEditorSystemAlert = (text: string) => {
    setEditorHistory(prev => [...prev, { sender: "v0", text }]);
  };

  // Filter Logic matching categories & text updates
  const filteredTemplates = useMemo(() => {
    let result = [...BOUTIQUE_TEMPLATES];

    // Category Tabs (Apps and Games etc)
    if (activeTab !== "All Projects") {
      result = result.filter(item => item.category === activeTab);
    }

    // Text Search
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      result = result.filter(item => 
        item.title.toLowerCase().includes(q) ||
        item.brandStyle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      );
    }

    // Sorting Options
    if (selectedSort === "Name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (selectedSort === "Popular") {
      // Sort primarily by likes (higher first)
      result.sort((a, b) => parseFloat(b.likes) - parseFloat(a.likes));
    }

    return result;
  }, [activeTab, searchQuery, selectedSort]);

  // Open Preview Modal Simulator
  const handleOpenPreview = (template: CuratedTemplate) => {
    setSelectedTemplate(template);
    // Bind template defaults
    setCustomTitle(template.hero.title);
    setCustomSlogan(template.hero.slogan);
    setCustomAccent(template.accentColor);
    setCustomScale("default");
    setMonogramText(template.initial);
    setActivePreviewSection("hero");
    setPreviewTab("ui");
    setIsSaved(false);
    logAction(`Storefront: Initialized real-time simulation sandbox for '${template.title}'`);
  };

  // Dynamic code editor update triggers, simulating the AI agent updating the React file code on client instruction
  const handleExecuteAIEditorPrompt = () => {
    if (!aiEditorPrompt.trim()) return;

    const userMsg = aiEditorPrompt;
    setAiEditorPrompt("");
    setEditorHistory(prev => [...prev, { sender: "user", text: userMsg }]);

    logAction(`AI Sandbox: Received request: "${userMsg}"`);
    setIsCompiling(true);
    setCompilationProgress(30);
    setCompilationStatus("Scanning React workspace rules...");

    setTimeout(() => {
      setCompilationProgress(75);
      setCompilationStatus("Applying customized UI attributes...");

      setTimeout(() => {
        setCompilationProgress(100);
        setIsCompiling(false);

        // Parse and change state based on standard keywords
        const lower = userMsg.toLowerCase();
        let feedback = "Successfully compiled! Modified your active code block to incorporate custom guidelines. Check out the updated Live Preview.";
        
        if (lower.includes("title") || lower.includes("heading") || lower.includes("name")) {
          setCustomTitle("Customized Live Atelier");
          feedback = "Updated absolute layout header component and title properties to 'Customized Live Atelier'.";
        } else if (lower.includes("color") || lower.includes("green") || lower.includes("blue") || lower.includes("red") || lower.includes("accent")) {
          setCustomAccent("#2E7D32"); // sage green placeholder
          feedback = "Adjusted CSS accent palette properties to sophisticated botanical green values.";
        } else if (lower.includes("slogan") || lower.includes("subtext") || lower.includes("quote")) {
          setCustomSlogan("A study in absolute visual control");
          feedback = "Refined brand slogan to: 'A study in absolute visual control' inside the lookbook container.";
        } else if (lower.includes("large") || lower.includes("big") || lower.includes("scale") || lower.includes("oversize")) {
          setCustomScale("oversized");
          feedback = "Adjusted typography size factors scaling headings and padding matrices up +15%.";
        } else if (lower.includes("small") || lower.includes("condensed") || lower.includes("tight")) {
          setCustomScale("condensed");
          feedback = "Condensed margins and typography size factors scaling margins down -10%.";
        }

        setEditorHistory(prev => [...prev, { sender: "v0", text: feedback }]);
        logAction(`AI Sandbox: ${feedback}`);
      }, 700);
    }, 700);
  };

  const handleUseTemplate = () => {
    logAction(`Storefront: Executed export module call. Template configured as live brand.`);
    alert(`Applied '${selectedTemplate?.title}' properties (Custom title: "${customTitle || selectedTemplate?.hero.title}") as your main production workspace layout.`);
  };

  const handleSaveCustomization = () => {
    setIsSaved(true);
    logAction(`Storefront: Cataloged custom template attributes.`);
    setTimeout(() => setIsSaved(false), 3000);
  };

  // Copy simulated code
  const handleCopyCode = () => {
    const code = getMockCodeString();
    navigator.clipboard.writeText(code);
    logAction(`Storefront Code: Copied simulated lookbook React block.`);
    alert("Copied code module to clipboard!");
  };

  // Helper code renderer with live parameter extraction
  const getMockCodeString = () => {
    if (!selectedTemplate) return "";
    const activeAccent = customAccent || selectedTemplate.accentColor;
    const activeTitle = customTitle || selectedTemplate.hero.title;
    const activeSlogan = customSlogan || selectedTemplate.hero.slogan;
    const activeInit = monogramText || selectedTemplate.initial;

    return `import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

/**
 * BRAND FOUNDATION ATELIER: ${selectedTemplate.title}
 * Style Model: ${selectedTemplate.brandStyle}
 * Created dynamically in White Cosmos v0 engine.
 */
export default function InteractiveAtelier() {
  const [monogram] = useState("${activeInit}");
  
  return (
    <div className="min-h-screen bg-[${selectedTemplate.bgColor}] text-[${selectedTemplate.textColor}] font-sans p-8 md:p-14 selection:bg-black selection:text-white">
      {/* Absolute minimalist label banner */}
      <div className="max-w-xl mx-auto space-y-8 select-none">
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-neutral-500 block">
          / ${activeInit} • ${activeSlogan}
        </span>
        
        <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-none uppercase">
          ${activeTitle}
        </h1>

        <p className="text-xs font-light leading-relaxed opacity-90 max-w-md">
          ${selectedTemplate.hero.subtext}
        </p>

        <blockquote className="border-l border-neutral-300 pl-4 py-0.5 italic text-xs text-neutral-600">
          ${selectedTemplate.hero.quote}
        </blockquote>

        <div className="pt-4">
          <button 
            className="px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300"
            style={{ 
              backgroundColor: "${selectedTemplate.textColor}", 
              className: "hover:opacity-90" 
            }}
          >
            ${selectedTemplate.hero.primaryCta}
          </button>
        </div>
      </div>
    </div>
  );
}`;
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-white text-neutral-900 select-none font-sans">
      
      {/* DYNAMIC PROGRESS INJECTOR OVERLAY */}
      <AnimatePresence>
        {isCompiling && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="max-w-md w-full space-y-6">
              <div className="relative w-16 h-16 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-neutral-100" />
                <div className="absolute inset-0 rounded-full border-4 border-black border-t-transparent animate-spin" />
              </div>
              <div className="space-y-2">
                <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-black">
                  Compiling Code Engine
                </h3>
                <p className="text-xs text-neutral-500 font-mono">
                  {compilationStatus}
                </p>
              </div>
              <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden border border-neutral-200">
                <motion.div 
                  className="bg-black h-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${compilationProgress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <div className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
                {compilationProgress}% Complete
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!selectedTemplate ? (
          
          <div className="flex-grow flex flex-col">
            
            {/* 1. v0.app-style HEROSCAPE PROMPT BOX */}
            <div className="w-full bg-white border-b border-neutral-100 pt-16 pb-12 px-4 text-center sticky top-0 bg-white/95 backdrop-blur-md z-30">
              <div className="max-w-3xl mx-auto space-y-6">
                
                {/* Heading Styled identically to v0 */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-950 font-sans select-none antialiased">
                  您想创建什么？
                </h2>

                {/* Main dynamic generated search / chatbot frame */}
                <div className="bg-white border border-neutral-200 rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.06)] overflow-hidden transition-all duration-300 focus-within:border-neutral-400 focus-within:shadow-[0_16px_48px_rgba(0,0,0,0.12)] p-1">
                  
                  {/* Text typing field */}
                  <textarea
                    rows={2}
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleGeneratePrompt();
                      }
                    }}
                    placeholder="让 v0 构建..."
                    className="w-full bg-transparent border-0 text-sm md:text-base text-neutral-900 focus:outline-none placeholder-neutral-400 px-4 py-3 resize-none select-text"
                  />

                  {/* Interactive input accessory bar */}
                  <div className="flex items-center justify-between px-3 pb-2 pt-1.5 border-t border-neutral-150">
                    
                    {/* Model selector dropdown pill */}
                    <div className="relative">
                      <button
                        onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
                        className="px-3 py-1.5 bg-neutral-100 hover:bg-neutral-150 rounded-lg text-xs font-bold text-neutral-700 font-mono flex items-center gap-1.5 cursor-pointer border border-neutral-200"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-neutral-500" />
                        <span>{modelDropdown}</span>
                        <ChevronDown className="w-3 h-3 text-neutral-500" />
                      </button>
                      
                      {modelDropdownOpen && (
                        <div className="absolute left-0 bottom-full mb-1 bg-white border border-neutral-200 rounded-xl shadow-xl w-36 py-1 z-40 text-left overflow-hidden">
                          {["v0 Max", "v0 Mini", "v0 Experimental"].map((ver) => (
                            <button
                              key={ver}
                              onClick={() => {
                                setModelDropdown(ver);
                                setModelDropdownOpen(false);
                                logAction(`Model Setting: Changed model to '${ver}'`);
                              }}
                              className="w-full px-3 py-2 text-xs font-mono text-neutral-700 hover:bg-neutral-100 text-left flex items-center justify-between"
                            >
                              <span>{ver}</span>
                              {modelDropdown === ver && <Check className="w-3.5 h-3.5 text-black" />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Submit layout parameters trigger buttons */}
                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={() => {
                          logAction("Triggered dynamic voice input simulation.");
                          setPromptInput("Build a Paris minimalist slow living wardrobe catalog with hand-draped silhouettes");
                        }}
                        className="p-2 hover:bg-neutral-100 text-neutral-500 rounded-lg transition cursor-pointer"
                        title="Speech Input"
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => handleGeneratePrompt()}
                        disabled={!promptInput.trim()}
                        className={`p-2.5 rounded-xl transition flex items-center justify-center gap-1.5 ${
                          promptInput.trim() 
                            ? "bg-black text-white cursor-pointer hover:bg-neutral-800" 
                            : "bg-neutral-100 text-neutral-300 cursor-not-allowed"
                        }`}
                        title="Generate Design"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>

                {/* Quick select buttons with beautiful custom visual icons */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {QUICK_PROMPT_PILLS.map((pill, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleGeneratePrompt(pill.prompt)}
                      className="px-3.5 py-1.5 bg-neutral-100 hover:bg-neutral-200 rounded-full text-xs font-sans text-neutral-700 transition cursor-pointer border border-neutral-100 flex items-center gap-1.5 select-none"
                    >
                      <span>{pill.icon}</span>
                      <span>{pill.text}</span>
                    </button>
                  ))}
                  
                  <button 
                    onClick={() => {
                      logAction("Storefront: Randomly initialized prompt variable layout.");
                      const randomPrompt = QUICK_PROMPT_PILLS[Math.floor(Math.random() * QUICK_PROMPT_PILLS.length)].prompt;
                      setPromptInput(randomPrompt);
                    }}
                    className="p-1.5 hover:bg-neutral-100 border border-neutral-200 rounded-full transition cursor-pointer"
                    title="Load Random Designer Brief"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-neutral-600" />
                  </button>
                </div>

              </div>
            </div>

            {/* 2. MAIN TEMPLATE STOREFRONT LIST */}
            <div className="max-w-7xl mx-auto w-full px-6 py-12 space-y-10 flex-grow text-left">
              
              {/* Filtering row header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-neutral-200 pb-5">
                <div className="space-y-1">
                  <h3 className="font-sans font-bold text-xl text-neutral-900 uppercase tracking-tight">
                    Start with a template
                  </h3>
                  <p className="text-xs text-neutral-500 font-sans font-light">
                    Browse responsive layouts, luxury frameworks, and bespoke code models ready to deploy.
                  </p>
                </div>

                {/* Tab layout matching the white UI mockup from v0 */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {CAT_TABS.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => {
                        setActiveTab(tab);
                        logAction(`Storefront: Changed active filter to '${tab}'`);
                      }}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg font-sans transition cursor-pointer whitespace-nowrap ${
                        activeTab === tab
                          ? "bg-black text-white"
                          : "text-neutral-600 bg-neutral-100 hover:bg-neutral-200"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Auxiliary Search and Sort bar */}
              <div className="flex flex-col sm:flex-row items-stretch gap-3 justify-between bg-neutral-50 p-2.5 rounded-xl border border-neutral-150">
                <div className="flex-1 relative flex items-center bg-white border border-neutral-200 rounded-lg px-3.5 focus-within:border-neutral-400">
                  <Search className="w-4 h-4 text-neutral-400 mr-2.5 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search templates, author labels, or brand styles..."
                    className="w-full bg-transparent border-none text-xs text-neutral-900 focus:outline-none placeholder-neutral-400 h-9 font-sans select-text"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs font-mono justify-end">
                  <span className="text-neutral-500 uppercase tracking-widest text-[9px]">Sort By:</span>
                  <div className="relative">
                    <select
                      value={selectedSort}
                      onChange={(e) => {
                        setSelectedSort(e.target.value as any);
                        logAction(`Sorter: Changed list sorting to ${e.target.value}`);
                      }}
                      className="px-3.5 py-2 bg-white border border-neutral-200 rounded-lg flex items-center gap-1 text-xs text-neutral-700 cursor-pointer focus:outline-none"
                    >
                      <option value="Popular">Most Popular</option>
                      <option value="Newest">New Editions</option>
                      <option value="Name">Name A-Z</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Template high fidelity cards grid */}
              {filteredTemplates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredTemplates.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleOpenPreview(item)}
                      className="bg-white border border-neutral-200 rounded-2xl group cursor-pointer overflow-hidden transition-all duration-300 hover:border-neutral-400 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] flex flex-col justify-between"
                    >
                      {/* Interactive Visual lookbook Image block */}
                      <div className="relative aspect-[1.5/1] w-full overflow-hidden bg-neutral-100 border-b border-neutral-150">
                        <img
                          src={item.coverImage}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                        />
                        
                        {/* Interactive floating badges */}
                        <div className="absolute top-4 left-4">
                          <span className="text-[9px] font-mono tracking-widest uppercase bg-black text-white px-2.5 py-0.5 rounded-full font-bold">
                            {item.badge}
                          </span>
                        </div>
                        
                        <div className="absolute top-4 right-4">
                          <span className="text-[9px] font-mono uppercase bg-white/95 text-neutral-800 px-2 py-0.5 rounded-full font-bold border border-neutral-200">
                            {item.category}
                          </span>
                        </div>
                      </div>

                      {/* Info & Metrics panel matching v0 metadata */}
                      <div className="p-5 space-y-3">
                        <div className="space-y-1">
                          <h4 className="font-sans font-bold text-sm text-neutral-900 group-hover:text-black transition uppercase tracking-wider truncate">
                            {item.title}
                          </h4>
                          <p className="text-[11px] text-neutral-500 font-sans tracking-wide truncate">
                            {item.brandStyle}
                          </p>
                        </div>

                        {/* Designer avatar meta bar */}
                        <div className="flex items-center justify-between pt-2.5 border-t border-neutral-100 text-neutral-500 font-sans">
                          {/* Designer Identity */}
                          <div className="flex items-center gap-2">
                            <img 
                              src={item.avatar} 
                              alt={item.author} 
                              className="w-5 h-5 rounded-full object-cover border border-neutral-200"
                            />
                            <span className="text-[11px] text-neutral-700 font-semibold">{item.author}</span>
                          </div>

                          {/* Stat count icons identical to v0 visual indicators */}
                          <div className="flex items-center gap-3 text-neutral-400 text-xs">
                            <div className="flex items-center gap-1" title="Views">
                              <Eye className="w-3.5 h-3.5" />
                              <span className="text-[10px] font-mono font-medium">{item.views}</span>
                            </div>
                            
                            <button
                              onClick={(e) => handleToggleFavorite(item.id, e)}
                              className="flex items-center gap-1 focus:outline-none hover:text-red-500 transition cursor-pointer"
                              title="Favorites"
                            >
                              <Heart className={`w-3.5 h-3.5 ${favorites.includes(item.id) ? "fill-red-500 text-red-500" : ""}`} />
                              <span className="text-[10px] font-mono font-medium">
                                {favorites.includes(item.id) ? parseInt(item.likes) + 1 : item.likes}
                              </span>
                            </button>
                          </div>
                        </div>

                      </div>

                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-16 text-center space-y-4 max-w-lg mx-auto">
                  <span className="text-4xl block opacity-30">📁</span>
                  <h4 className="font-sans font-bold text-neutral-800">No Projects Found</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed max-w-sm mx-auto">
                    Try adjusting your search criteria, clearing search text inputs, or switching category headers to explore creative assets.
                  </p>
                  <div>
                    <button
                      onClick={() => {
                        setActiveTab("All Projects");
                        setSearchQuery("");
                      }}
                      className="px-4 py-2 bg-black text-white rounded-lg text-xs font-bold uppercase transition hover:bg-neutral-800 cursor-pointer"
                    >
                      Reset All Filters
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        ) : (
          
          /* 3. COUTURE SIDE-BY-SIDE SANDBOX CUSTOMIZER */
          <div className="flex-1 flex flex-col bg-[#FAF9F6]">
            
            {/* Context/Control Header inside the editor */}
            <div className="bg-white border-b border-neutral-200 px-6 py-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 sticky top-0 z-30 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
              
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setSelectedTemplate(null);
                    logAction("Storefront: Exited workspace sandbox back to catalog overview.");
                  }}
                  className="p-2 border border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 text-neutral-850 rounded-xl transition cursor-pointer bg-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono uppercase bg-neutral-100 border border-neutral-200 text-neutral-600 px-2 py-0.5 rounded-full font-bold">
                      {selectedTemplate.category}
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">By {selectedTemplate.author}</span>
                  </div>
                  <h3 className="font-sans font-extrabold text-base text-neutral-900 uppercase">
                    {selectedTemplate.title} — WORKSPACE
                  </h3>
                </div>
              </div>

              {/* Viewports layout controls */}
              <div className="flex flex-wrap items-center gap-3 font-mono text-[10px]">
                
                {/* View/Code Tabs Toggle */}
                <div className="flex bg-neutral-100 p-0.5 rounded-xl border border-neutral-200">
                  <button
                    onClick={() => {
                      setPreviewTab("ui");
                      logAction("Sandbox: Swapped view panel to lookbook frame UI.");
                    }}
                    className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition flex items-center gap-1.5 font-bold ${
                      previewTab === "ui" 
                        ? "bg-white text-black shadow-sm" 
                        : "text-neutral-500 hover:text-neutral-800"
                    }`}
                  >
                    <Layout className="w-3.5 h-3.5" />
                    <span>PREVIEW UI</span>
                  </button>
                  <button
                    onClick={() => {
                      setPreviewTab("code");
                      logAction("Sandbox: Swapped view panel to standalone React source code.");
                    }}
                    className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition flex items-center gap-1.5 font-bold ${
                      previewTab === "code" 
                        ? "bg-white text-black shadow-sm" 
                        : "text-neutral-500 hover:text-neutral-800"
                    }`}
                  >
                    <Code className="w-3.5 h-3.5" />
                    <span>SOURCE CODE</span>
                  </button>
                </div>

                {/* Viewport Resizer widget */}
                {previewTab === "ui" && (
                  <div className="flex bg-neutral-100 p-0.5 rounded-xl border border-neutral-200">
                    {[
                      { id: "desktop", label: "DESKTOP", icon: <Monitor className="w-3.5 h-3.5" /> },
                      { id: "tablet", label: "TABLET", icon: <Tablet className="w-3.5 h-3.5" /> },
                      { id: "mobile", label: "MOBILE", icon: <Smartphone className="w-3.5 h-3.5" /> }
                    ].map((dev) => (
                      <button
                        key={dev.id}
                        onClick={() => {
                          setPreviewDevice(dev.id as any);
                          logAction(`Viewport Scale: Swapped simulator grid width limit to '${dev.id}'`);
                        }}
                        className={`px-3 py-1.5 rounded-lg cursor-pointer transition flex items-center gap-1.5 font-black uppercase tracking-wider ${
                          previewDevice === dev.id 
                            ? "bg-white text-black shadow-sm" 
                            : "text-neutral-500 hover:text-neutral-800"
                        }`}
                        title={`Preview in ${dev.label}`}
                      >
                        {dev.icon}
                        <span className="hidden sm:inline">{dev.label}</span>
                      </button>
                    ))}
                  </div>
                )}

              </div>

            </div>

            {/* Split canvas grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 items-start flex-1 min-h-[580px]">
              
              {/* Left Column: Configurator & Chat Modify Sidebar */}
              <div className="lg:col-span-4 space-y-5 bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm text-left">
                
                {/* Active Parameters Controls Accordion */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                    <span className="font-sans font-bold text-xs uppercase text-neutral-900 tracking-wider">
                      Atelier Variables Customizer
                    </span>
                    <Sliders className="w-3.5 h-3.5 text-neutral-400" />
                  </div>

                  {/* Custom Title Input */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-neutral-600 uppercase font-sans">Bespoke Title:</label>
                    <input
                      type="text"
                      value={customTitle}
                      onChange={(e) => {
                        setCustomTitle(e.target.value);
                        logAction(`Sandbox Customization: Changed brand title parameter dynamically.`);
                      }}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:border-neutral-400 font-sans select-text"
                    />
                  </div>

                  {/* Custom Slogan Input */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-neutral-600 uppercase font-sans">Brand Slogan:</label>
                    <input
                      type="text"
                      value={customSlogan}
                      onChange={(e) => {
                        setCustomSlogan(e.target.value);
                        logAction(`Sandbox Customization: Changed brand slogan parameter dynamically.`);
                      }}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:border-neutral-400 font-sans select-text"
                    />
                  </div>

                  {/* Row of custom details */}
                  <div className="grid grid-cols-2 gap-3">
                    {/* Monogram / Signature */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-600 uppercase font-sans">Aesthetic Mark:</label>
                      <input
                        type="text"
                        value={monogramText}
                        onChange={(e) => {
                          setMonogramText(e.target.value.toUpperCase());
                          logAction(`Sandbox Customization: Changed signature monogram mark dynamically.`);
                        }}
                        maxLength={5}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:border-neutral-400 uppercase font-mono tracking-widest select-text"
                      />
                    </div>

                    {/* Accent Color picker */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-600 uppercase font-sans">Atmosphere Tint:</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={customAccent || selectedTemplate.accentColor}
                          onChange={(e) => {
                            setCustomAccent(e.target.value);
                            logAction(`Atmosphere: Set primary hex color value to ${e.target.value}`);
                          }}
                          className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-none shrink-0"
                        />
                        <span className="text-[10px] font-mono text-neutral-500 uppercase">
                          {customAccent || selectedTemplate.accentColor}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Scale adjustment slider */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-neutral-600 uppercase block font-sans">Layout Proportion Dynamics:</span>
                    <div className="flex bg-neutral-100 p-1 rounded-lg border border-neutral-200 text-[10px] font-sans">
                      {[
                        { id: "condensed", label: "Condensed (-10%)" },
                        { id: "default", label: "Default Ratio" },
                        { id: "oversized", label: "Editorial Wide (+15%)" }
                      ].map((sc) => (
                        <button
                          key={sc.id}
                          onClick={() => {
                            setCustomScale(sc.id as any);
                            logAction(`Proportions Setting: Swapped scale focus to ${sc.id}`);
                          }}
                          className={`flex-1 py-1.5 rounded-md cursor-pointer text-center font-bold transition ${
                            customScale === sc.id 
                              ? "bg-white text-black shadow-sm" 
                              : "text-neutral-500 hover:text-black"
                          }`}
                        >
                          {sc.label}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Simulated AI dynamic modifier prompt feed - v0.app style */}
                <div className="pt-4 border-t border-neutral-150 space-y-3.5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-neutral-850" />
                    <span className="font-sans font-bold text-xs uppercase text-neutral-900 tracking-wider">
                      v0 Real-Time AI Generation Agent
                    </span>
                  </div>

                  {/* Scrollable instructions feed dialogue box representing simulated compilation logs */}
                  <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200 font-sans text-xs space-y-2 max-h-40 overflow-y-auto select-text">
                    {editorHistory.map((item, idx) => (
                      <div 
                        key={idx} 
                        className={`p-2 rounded-lg leading-relaxed ${
                          item.sender === "v0" 
                            ? "bg-white text-neutral-700 italic border border-neutral-150" 
                            : "bg-black text-white font-medium ml-4"
                        }`}
                      >
                        <span className="font-bold font-mono text-[9px] uppercase tracking-wider block opacity-75 mb-0.5">
                          {item.sender === "v0" ? "✦ Assistant" : "👤 User Instruction"}
                        </span>
                        {item.text}
                      </div>
                    ))}
                  </div>

                  {/* Text typing field for compiling prompts */}
                  <div className="flex items-center gap-2 bg-neutral-50 rounded-xl p-1.5 border border-neutral-200">
                    <input
                      type="text"
                      value={aiEditorPrompt}
                      onChange={(e) => setAiEditorPrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleExecuteAIEditorPrompt();
                        }
                      }}
                      placeholder="Prompt AI designer to alter layout details..."
                      className="flex-grow bg-transparent border-0 text-xs text-neutral-900 focus:outline-none placeholder-neutral-400 px-3 py-2 select-text"
                    />
                    <button
                      onClick={handleExecuteAIEditorPrompt}
                      disabled={!aiEditorPrompt.trim()}
                      className={`p-2 rounded-lg transition ${
                        aiEditorPrompt.trim() 
                          ? "bg-black text-white cursor-pointer hover:bg-neutral-800" 
                          : "bg-neutral-200 text-neutral-300 cursor-not-allowed"
                      }`}
                    >
                      <CornerDownLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Primary boutique controls */}
                <div className="space-y-2 pt-4 border-t border-neutral-150 font-sans">
                  <button
                    onClick={handleUseTemplate}
                    className="w-full py-3 bg-black text-white text-xs font-bold tracking-[0.2em] rounded-xl cursor-pointer text-center block transition hover:bg-neutral-800 uppercase shadow-md"
                  >
                    DEPLOY THIS DESIGN
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleSaveCustomization}
                      className={`py-2.5 rounded-lg text-[11px] font-bold tracking-[0.1em] border flex items-center justify-center gap-1.5 cursor-pointer uppercase transition ${
                        isSaved ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400"
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          ARCHIVED
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5 text-neutral-500" />
                          Save Config
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        logAction("Sandbox: Refreshed simulator variable state.");
                        handleOpenPreview(selectedTemplate);
                        addEditorSystemAlert("Reverted active design back to template default variables.");
                      }}
                      className="py-2.5 bg-white border border-neutral-200 hover:border-neutral-400 rounded-lg text-[11px] font-bold tracking-[0.1em] text-neutral-700 flex items-center justify-center gap-1.5 cursor-pointer transition uppercase"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-neutral-400" />
                      Restore
                    </button>
                  </div>
                </div>

              </div>

              {/* Right Column: Dynamic Lookbook Live Frame OR Code panel */}
              <div className="lg:col-span-8 flex flex-col items-center">
                
                {previewTab === "ui" ? (
                  
                  /* RESPONSIVE ATELIER PREVIEW SHELL */
                  <div 
                    className={`bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.04)] transition-all duration-300 relative ${
                      previewDevice === "desktop" 
                        ? "w-full min-h-[580px]" 
                        : previewDevice === "tablet" 
                        ? "w-[580px] min-h-[540px]" 
                        : "w-[330px] min-h-[510px]"
                    }`}
                  >
                    
                    {/* Simulated Browser Access Toolbar Stripe */}
                    <div className="bg-neutral-50 px-4 py-2.5 border-b border-neutral-150 flex items-center justify-between select-none text-[10px] font-mono text-neutral-500 uppercase">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-200 border border-neutral-200 block" />
                        <span className="text-neutral-600 font-bold">{customTitle || selectedTemplate.title} — LIVE PREVIEW</span>
                      </div>
                      
                      {/* Nav anchors through interactive lookbook details */}
                      <div className="hidden md:flex items-center gap-2.5 text-[9.5px]">
                        {["hero", "products", "story", "footer"].map((section) => (
                          <button
                            key={section}
                            onClick={() => {
                              setActivePreviewSection(section as any);
                              logAction(`Atelier Navigation: Clicked anchor jump to section '${section}'`);
                            }}
                            className={`px-2 py-0.5 rounded transition uppercase ${
                              activePreviewSection === section
                                ? "bg-black text-white"
                                : "text-neutral-400 hover:text-black"
                            }`}
                          >
                            {section}
                          </button>
                        ))}
                      </div>

                      <div className="bg-[#FAF9F5] border border-neutral-200 text-neutral-700 font-bold px-2 py-0.5 rounded-md text-[9px] tracking-wide">
                        {previewDevice.toUpperCase()}
                      </div>
                    </div>

                    {/* INTERACTIVE COMPRESSED IFRAME EMULATION PANEL */}
                    <div 
                      className="p-8 md:p-14 text-left relative transition-all duration-300 flex flex-col justify-center min-h-[440px] font-sans overflow-y-auto"
                      style={{
                        backgroundColor: selectedTemplate.bgColor,
                        color: selectedTemplate.textColor,
                      }}
                    >
                      <AnimatePresence mode="wait">
                        {activePreviewSection === "hero" && (
                          <motion.div 
                            key="hero"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6 max-w-xl mx-auto w-full"
                          >
                            <span 
                              className="font-mono tracking-[0.25em] block uppercase opacity-75 font-bold"
                              style={{ 
                                fontSize: customScale === "oversized" ? "10px" : customScale === "condensed" ? "8px" : "9px",
                              }}
                            >
                              / {monogramText || selectedTemplate.initial} — {customSlogan || selectedTemplate.hero.slogan}
                            </span>
                            
                            <h2 
                              className={`leading-none font-light tracking-[0.05em] text-inherit uppercase ${selectedTemplate.fontDisplay}`}
                              style={{
                                fontSize: customScale === "oversized" ? "3.2rem" : customScale === "condensed" ? "2rem" : "2.5rem",
                              }}
                            >
                              {customTitle || selectedTemplate.hero.title}
                            </h2>
                            
                            <p className="text-xs font-light leading-relaxed opacity-85">
                              {selectedTemplate.hero.subtext}
                            </p>

                            <blockquote className="border-l border-neutral-300 pl-4 py-0.5 italic text-xs opacity-75">
                              {selectedTemplate.hero.quote}
                            </blockquote>

                            <div className="pt-2">
                              {/* Apply custom atmospheric color parameters to button layout attributes */}
                              <button 
                                className="px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer transition-all duration-350 shadow-sm"
                                style={{
                                  border: `1px solid ${selectedTemplate.textColor}`,
                                  backgroundColor: selectedTemplate.textColor,
                                  color: selectedTemplate.bgColor
                                }}
                              >
                                {selectedTemplate.hero.primaryCta}
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {activePreviewSection === "products" && (
                          <motion.div 
                            key="products"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6 w-full"
                          >
                            <span className="font-mono text-[9px] tracking-[0.2em] block uppercase opacity-85 border-b border-current/15 pb-2 font-bold">
                              / SELECTED ARCHIVAL INVENTORY PIECES
                            </span>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                              {selectedTemplate.products.map((p) => (
                                <div 
                                  key={p.id} 
                                  className="border p-5 flex flex-col justify-between space-y-4 bg-current/[0.01]"
                                  style={{ borderColor: `${selectedTemplate.textColor}1A` }}
                                >
                                  <div className="space-y-1.5">
                                    <span className="font-mono text-[8px] opacity-70 block tracking-wider">{p.refCode}</span>
                                    <h4 className="font-sans font-bold text-xs uppercase text-inherit tracking-widest">{p.title}</h4>
                                    <p className="text-[10.5px] font-light leading-relaxed opacity-80">{p.description}</p>
                                  </div>

                                  <div 
                                    className="flex justify-between items-center font-mono text-[9.5px] uppercase pt-2 border-t"
                                    style={{ borderTopColor: `${selectedTemplate.textColor}1A` }}
                                  >
                                    <span className="font-bold text-xs">{p.price}</span>
                                    <span className="opacity-70 bg-current/5 px-2 py-0.5 text-[8.5px] rounded border border-current/10">
                                      {p.tag}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {activePreviewSection === "story" && (
                          <motion.div 
                            key="story"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6 max-w-xl mx-auto w-full"
                          >
                            <span className="font-mono text-[9px] tracking-[0.2em] block uppercase opacity-80 border-b border-current/15 pb-2 font-bold">
                              / BRAND PHILOSOPHY & DNA CONCEPT
                            </span>

                            <div className="space-y-5">
                              <div>
                                <span className="font-mono text-[8.5px] uppercase opacity-60 block">Design Philosophy:</span>
                                <h4 className="font-sans font-bold text-xs uppercase text-inherit tracking-widest">{selectedTemplate.story.concept}</h4>
                              </div>

                              <p className="text-[11px] font-light leading-relaxed opacity-85">
                                {selectedTemplate.story.details}
                              </p>

                              <p className="text-[11px] font-light leading-relaxed opacity-85 italic">
                                <strong>Sensory Triggers:</strong> {selectedTemplate.story.trigger}
                              </p>

                              <div className="text-right pt-2 font-mono text-[10px] tracking-widest opacity-70">
                                {selectedTemplate.story.heritage}
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {activePreviewSection === "footer" && (
                          <motion.div 
                            key="footer"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-8 w-full border-t border-current/15 pt-6"
                          >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                              <div className="space-y-1">
                                <span className="font-sans font-extrabold text-[#111111] text-xs uppercase block tracking-wider">
                                  {customTitle || selectedTemplate.title}
                                </span>
                                <p className="text-[10.5px] font-light opacity-80 max-w-sm">{selectedTemplate.footer.tagline}</p>
                              </div>

                              <div className="space-y-1 font-mono text-right text-[10px]">
                                <span className="block opacity-70">{selectedTemplate.footer.coordinates}</span>
                                <span className="block text-[8.5px] opacity-65">{selectedTemplate.footer.copyright}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Sticky navigation helper row at the base of the iframe */}
                    <div className="absolute bottom-0 inset-x-0 p-3 bg-white border-t border-neutral-150 flex justify-between items-center text-[10px] text-neutral-400 font-sans z-10">
                      <span>Live Sandbox compiling output active</span>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-pulse" />
                        <span className="text-neutral-600 font-mono text-[9px] uppercase font-bold">Ready</span>
                      </div>
                    </div>

                  </div>
                ) : (
                  
                  /* RAW STANDALONE CODE BLOCK VIEWER */
                  <div className="w-full bg-[#1e1e1e] border border-neutral-800 rounded-2xl overflow-hidden shadow-xl text-left font-mono">
                    
                    {/* Console header bar */}
                    <div className="bg-[#151515] px-4 py-3 border-b border-neutral-800 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-neutral-400" />
                        <span className="text-neutral-300 text-xs font-bold leading-none">InteractiveAtelier.tsx</span>
                      </div>

                      <button
                        onClick={handleCopyCode}
                        className="px-3 py-1.5 bg-[#2a2a2a] hover:bg-[#383838] rounded-lg text-[10px] text-zinc-300 hover:text-white transition cursor-pointer flex items-center gap-1 border border-neutral-700 font-bold"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY CODE</span>
                      </button>
                    </div>

                    {/* Preformatted highlight representation block */}
                    <pre className="p-6 text-xs text-neutral-300 overflow-x-auto leading-relaxed max-h-[500px] select-text">
                      <code>{getMockCodeString()}</code>
                    </pre>

                    {/* base info labels */}
                    <div className="bg-[#151515] px-4 py-2 border-t border-neutral-850 text-[10px] text-neutral-500 text-right">
                      Format: React Functional Component • Total size: ~1.4KB
                    </div>

                  </div>
                )}

              </div>

            </div>

          </div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
