import express from "express";
import path from "path";
import cors from "cors";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(cors());

  // Initialize Gemini API Client securely
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      console.log("AI RUNTIME OS: Cognitive Gemini Kernel initialized successfully.");
    } catch (e) {
      console.error("AI RUNTIME OS: Error initializing Gemini Client, using backup synthetic emulator.", e);
    }
  } else {
    console.warn("AI RUNTIME OS: GEMINI_API_KEY missing. Activating high-accuracy heuristic emulation mode.");
  }

  // --- Core Simulated OS Database & State ---
  let systemProcesses = [
    { id: "proc-1", name: "OmniCore-Scheduler-v1", type: "Kernel", status: "RUNNING", cpu: 4.8, ram: 124, threads: 16, uptime: 1842, priority: "CRITICAL" },
    { id: "proc-2", name: "AgentMemory-VectorDB", type: "Storage", status: "RUNNING", cpu: 8.2, ram: 652, threads: 32, uptime: 1842, priority: "HIGH" },
    { id: "proc-3", name: "SemanticRouter-v4", type: "Routing", status: "RUNNING", cpu: 1.2, ram: 142, threads: 8, uptime: 1250, priority: "HIGH" },
    { id: "proc-4", name: "SecuredSandbox-Node_01", type: "Sandbox", status: "RUNNING", cpu: 0.1, ram: 64, threads: 4, uptime: 954, priority: "MEDIUM" },
    { id: "proc-5", name: "SecuredSandbox-Node_02", type: "Sandbox", status: "SUSPENDED", cpu: 0.0, ram: 12, threads: 1, uptime: 420, priority: "MEDIUM" },
    { id: "proc-6", name: "InternetWeb-CrawlerDaemon", type: "Network", status: "IDLE", cpu: 0.0, ram: 98, threads: 2, uptime: 110, priority: "LOW" },
    { id: "proc-7", name: "ModelInference-GPU-Bridge", type: "Inference", status: "RUNNING", cpu: 14.5, ram: 1048, threads: 64, uptime: 1842, priority: "CRITICAL" }
  ];

  let systemVariables = {
    semanticTemperature: 0.7,
    maxStepsQuota: 120,
    networkEnforceStrict: true,
    activeSandboxGasLimit: 500000,
    memoryPurgePolicy: "AUTO"
  };

  const vectorDbIndex = [
    { key: "kernel.core.heuristics", tags: ["core", "scheduler", "parameters"], coords: [0.12, 0.85], tokens: 248, summary: "Main boot policies, thread count limits, safe telemetry flags, CPU scale weights." },
    { key: "security.sandbox.boundary_policy", tags: ["security", "sandbox", "gas"], coords: [0.89, 0.15], tokens: 1024, summary: "Disallow raw write syscalls under active agent tasks. Gas throttle thresholds." },
    { key: "agent.memory.session_history", tags: ["session", "agent", "user"], coords: [0.65, 0.44], tokens: 4120, summary: "Previous conversations, system summaries, customized cognitive constraints of user." },
    { key: "router.semantic_temperature", tags: ["routing", "temperature", "llm"], coords: [0.34, 0.72], tokens: 196, summary: "Configured temperature mapping. Auto-scales from 0.2 (strict task) to 1.1 (creative brainstorm)." },
    { key: "user.intent.personalized_context", tags: ["user", "preferences", "biography"], coords: [0.71, 0.82], tokens: 850, summary: "Direct personalization constraints. Limits response token ceiling for high-verbosity queries." },
    { key: "vector.indexer.metadata_graph", tags: ["vector", "index", "memory"], coords: [0.45, 0.23], tokens: 1450, summary: "Relational maps between key value pairs and context variables. Re-calculated hourly." },
    { key: "sandbox.packet_filter.rules", tags: ["security", "network", "firewall"], coords: [0.81, 0.32], tokens: 530, summary: "Deny outbound communication to untrusted domains during agent code synthesis steps." }
  ];

  // --- API Routes ---

  // Endpoint 1: Get complete real-time OS Kernel diagnostics
  app.get("/api/os/diagnostics", (req, res) => {
    // Generate slight fluctuations to simulate living hardware metrics
    const cpuTotal = parseFloat((systemProcesses.reduce((acc, p) => acc + (p.status === "RUNNING" ? p.cpu : 0), 0) + Math.random() * 2).toFixed(1));
    const ramTotal = systemProcesses.reduce((acc, p) => acc + (p.status === "RUNNING" ? p.ram : 0), 0) + Math.floor(Math.random() * 8);
    const diskUsage = 64.2; // percent
    const latency = Math.floor(Math.sin(Date.now() / 10000) * 12 + 42); // ms

    res.json({
      hardware: {
        cpuTotal,
        ramUsed: ramTotal,
        ramTotal: 8192,
        diskUsed: diskUsage,
        latencyMs: Math.max(8, latency),
        gpuLoadUsed: cpuTotal > 20 ? 82 : 14,
        timestamp: new Date().toISOString()
      },
      processes: systemProcesses,
      variables: systemVariables
    });
  });

  // Endpoint 2: Toggle / Restart system processes
  app.post("/api/os/process-control", (req, res) => {
    const { processId, action } = req.body;
    const processIndex = systemProcesses.findIndex(p => p.id === processId);

    if (processIndex === -1) {
      return res.status(404).json({ error: "System Process Registry Code Not Found" });
    }

    const proc = systemProcesses[processIndex];
    if (action === "STOP") {
      proc.status = "SUSPENDED";
      proc.cpu = 0.0;
    } else if (action === "START") {
      proc.status = "RUNNING";
      proc.cpu = proc.priority === "CRITICAL" ? 12.0 : 4.5;
    } else if (action === "RESTART") {
      proc.status = "RUNNING";
      proc.cpu = 1.0;
      proc.uptime = 0;
    }

    res.json({ success: true, process: proc });
  });

  // Endpoint 3: Update system runtime variables
  app.post("/api/os/variable-update", (req, res) => {
    const { key, value } = req.body;
    if (key in systemVariables) {
      (systemVariables as any)[key] = value;
      return res.json({ success: true, variables: systemVariables });
    }
    res.status(400).json({ error: "Invalid Kernel Variable Identifier" });
  });

  // Endpoint 4: Search Neural Memory (Vector Space coordinates closest vector match)
  app.post("/api/os/vector-search", (req, res) => {
    const { query } = req.body;
    const cleanQuery = (query || "").toLowerCase();

    // Calculate simulated cosine similarity matching tags/keys
    const results = vectorDbIndex.map(vector => {
      let score = 0.15; // default base similarity
      
      const words = cleanQuery.split(/\s+/);
      words.forEach((word: string) => {
        if (!word) return;
        if (vector.key.toLowerCase().includes(word)) score += 0.45;
        vector.tags.forEach(tag => {
          if (tag.toLowerCase().includes(word)) score += 0.25;
        });
        if (vector.summary.toLowerCase().includes(word)) score += 0.15;
      });

      // Clamp score to 0.99
      const similarity = parseFloat(Math.min(0.99, score).toFixed(2));
      return {
        ...vector,
        similarity
      };
    });

    // Sort by highest similarity
    results.sort((a, b) => b.similarity - a.similarity);

    res.json({
      query: cleanQuery,
      results,
      status: "STRICT_SEMANTIC_MATCH_SECURED"
    });
  });

  // ==========================================
  // Premium Template Intelligence Engine Endpoints
  // ==========================================

  // Endpoint P1: Brand DNA Extractor
  app.post("/api/premium/dna-extractor", async (req, res) => {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: "Missing Target URL for Premium DNA Extraction" });
    }

    const cleanUrl = url.toLowerCase().trim();

    // System prompt for Gemini-assisted Luxury Visual DNA breakdown
    const systemPromptText = `
      You are the AI Luxury Brand Visual DNA Extractor (高级视觉系统分析师).
      Given a premium brand name or website URL, extract its precise, top-tier aesthetic blueprints and styling attributes.
      You must return a valid, clean JSON response. Do not include markdown code blocks.
      Use this exact JSON schema:
      {
        "brand": "The cleaned up official name",
        "philosophy": "A poetic designer level philosophy (e.g., 'Radical intellectual restraint.'), about 1-2 sentences",
        "spacing": "airy" | "dense" | "absolute-restraint",
        "radius": "none" | "sm" | "md" | "lg" | "capsule",
        "shadow": "no-shadow" | "hairline-offset" | "soft-depth" | "neon-atmosphere",
        "density": "low" | "medium" | "high",
        "heroPresentation": "cinematic-center" | "split-interactive" | "typography-focus" | "asymmetric-stagger",
        "typography": {
          "display": "font name for titles, e.g. Space Grotesk, Playfair Display, Outfit",
          "body": "font name for bodies, e.g. Inter, JetBrains Mono",
          "tracking": "tracking-tight" | "tracking-wide" | "tracking-widest"
        },
        "colors": {
          "background": "A matching luxurious hex code, e.g., #FAF9F6",
          "text": "Main text color, e.g., #1A1A1A",
          "accent": "Minimalist pop accent hex code, e.g., #4F46E5",
          "subtle": "Soft separator styling lines hex, e.g., #E5E7EB",
          "accentHover": "Slightly altered accent for animations, e.g. #3730A3"
        },
        "aestheticSecrets": [
          "Unique aesthetic detail 1, e.g., Extreme empty space (65%+ negative space ratio) is used to contextualize editorial photography.",
          "Unique aesthetic detail 2, e.g., Complete elimination of color gradients and rounded buttons to focus on mechanical box typography."
        ],
        "luxuryIndex": 98
      }
    `;

    // Try Gemini if available
    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: `System Instruction: ${systemPromptText}\n\nExtract and parse Luxury Brand DNA details for input: "${cleanUrl}"`,
          config: {
            responseMimeType: "application/json"
          }
        });

        const textOutput = response.text || "";
        try {
          const parsedResult = JSON.parse(textOutput.trim());
          return res.json(parsedResult);
        } catch (parseError) {
          console.warn("AI PREMIUM ENGINE: Could not parse output, extracting with regex", parseError);
          const jsonMatch = textOutput.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            return res.json(JSON.parse(jsonMatch[0]));
          }
          throw new Error("Unable to parse brand DNA schema");
        }
      } catch (e) {
        console.warn("AI PREMIUM ENGINE: Gemini failed, calling back to premium preset rules", e);
      }
    }

    // High fidelity presets fallback if local offline
    if (cleanUrl.includes("apple")) {
      return res.json({
        brand: "Apple Inc.",
        philosophy: "The ultimate synthesis of engineering logic and visual minimalism.",
        spacing: "airy",
        radius: "lg",
        shadow: "soft-depth",
        density: "low",
        heroPresentation: "cinematic-center",
        typography: { display: "Outfit", body: "Inter", tracking: "tracking-tight" },
        colors: { background: "#F5F5F7", text: "#1D1D1F", accent: "#0071E3", subtle: "#D2D2D7", accentHover: "#0058B0" },
        aestheticSecrets: [
          "Microscopic text contrast: Utilizing subtle dark grays instead of pure #000000 to keep visual reading smooth and warm.",
          "Perfect spatial rhythm: 120px desktop padding gaps are strictly paired with absolute display type hierarchy."
        ],
        luxuryIndex: 96
      });
    }

    if (cleanUrl.includes("stripe")) {
      return res.json({
        brand: "Stripe",
        philosophy: "A fluid, complex visual grid of cyber-native transaction architecture.",
        spacing: "airy",
        radius: "md",
        shadow: "soft-depth",
        density: "medium",
        heroPresentation: "split-interactive",
        typography: { display: "Space Grotesk", body: "Inter", tracking: "tracking-tight" },
        colors: { background: "#FFFFFF", text: "#0A2540", accent: "#635BFF", subtle: "#EAF0F6", accentHover: "#5145CD" },
        aestheticSecrets: [
          "Slightly warm base: Background tones are kept perfectly off-white to encourage transaction confidence.",
          "Subdued active highlights: Interactive details are given highly specific color states to minimize cognitive distraction."
        ],
        luxuryIndex: 94
      });
    }

    if (cleanUrl.includes("nike")) {
      return res.json({
        brand: "Nike Design Core",
        philosophy: "Aggressive visual tension and colossal, heavy-impact display grids.",
        spacing: "absolute-restraint",
        radius: "none",
        shadow: "no-shadow",
        density: "high",
        heroPresentation: "asymmetric-stagger",
        typography: { display: "Outfit", body: "Inter", tracking: "tracking-tighter" },
        colors: { background: "#111111", text: "#FAF9F6", accent: "#FFFFFF", subtle: "#2C2C2C", accentHover: "#CCCCCC" },
        aestheticSecrets: [
          "Kinetic Tension: High-density italic tracking is mapped directly beside massive product photos to evoke immediate energy.",
          "Elimination of visual fluff: Standard buttons are flattened into sharp rectangles, avoiding all modern round-bubble trends."
        ],
        luxuryIndex: 92
      });
    }

    if (cleanUrl.includes("celine") || cleanUrl.includes("luxury")) {
      return res.json({
        brand: "CELINE Paris",
        philosophy: "Poetic intellectual silence. Elite European high-fashion publishing restraint.",
        spacing: "airy",
        radius: "none",
        shadow: "no-shadow",
        density: "low",
        heroPresentation: "typography-focus",
        typography: { display: "Playfair Display", body: "JetBrains Mono", tracking: "tracking-widest" },
        colors: { background: "#FAF9F6", text: "#0A0A0A", accent: "#8B7E66", subtle: "#EAE7E1", accentHover: "#6E624C" },
        aestheticSecrets: [
          "The 'Silence as Frame' rule: Spacing ratios are expanded to 75% raw canvas negative space.",
          "Radical typography asymmetry: Big serif titles are offset against tiny monospace technical annotations."
        ],
        luxuryIndex: 99
      });
    }

    // Default Custom Extrapolated Brand DNA
    return res.json({
      brand: url.charAt(0).toUpperCase() + url.slice(1),
      philosophy: "Synthesized visual elegance curating a modern, responsive digital canvas.",
      spacing: "airy",
      radius: "md",
      shadow: "soft-depth",
      density: "medium",
      heroPresentation: "cinematic-center",
      typography: { display: "Outfit", body: "Inter", tracking: "tracking-tight" },
      colors: { background: "#FAF9F6", text: "#1A1A1A", accent: "#4F46E5", subtle: "#E5E7EB", accentHover: "#3730A3" },
      aestheticSecrets: [
        "Balanced empty segments (40%-50% negative space) ensuring content has immediate spatial volume.",
        "Precise borders instead of bulky shadows to emphasize high-end architectural discipline."
      ],
      luxuryIndex: 90
    });
  });

  // Endpoint P2: Aesthetic Quality Laws Repair Engine
  app.post("/api/premium/quality-laws-repair", async (req, res) => {
    const { templateData } = req.body;
    if (!templateData) {
      return res.status(400).json({ error: "Missing Template Specs to aestheticize" });
    }

    // Deep high-end transformation rules
    const systemPromptText = `
      You are the AI Supreme Aesthetic Refinement Engine (高级感净化引擎).
      Your core job is to take a cheap, cluttered, visually broken UI template layout configuration (represented as a JSON structure with low contrast, messy radial gradients, heavy bulky shadows, dense spacing, rounded bubbles, the hallmarks of amateur design) and repair it into an ultra-premium visual masterpiece of world-class design standards.

      Explain the aesthetic transformation step-by-step applying the 4 Sacred Aesthetic Laws:
      1. CRITICAL RESTRAINT (克制律) - Eliminate aggressive gradients, multiple primary colors, heavy shadows. Convert to high-contrast solid sophisticated systems.
      2. AIRY SPACE (空灵律) - Blow out cramped paddings and spacing. Enforce breathing margins (60%+ empty ratio).
      3. PATTERNS OF FRICTION (肌理感/发丝影) - Turn bulky shadows into hairline separators (#eaeaea, 1px) or subtle offset borders.
      4. INTEGRAL RATIO (比例整合律) - Fine-tune typography scales, line-heights, display letter tracking.

      You must return a valid, clean JSON response. Do not include markdown code blocks.
      Conform exactly to this JSON schema:
      {
        "logs": [
          "Step-by-step details of transformations applied according to the Aesthetic Laws, e.g., '[克制律] Removed cheap multi-color linear gradient; replaced with warm bone white solid background (#F9F6F0).'"
        ],
        "repairedSpecs": {
          "background": "Luxurious hex code of new background",
          "text": "Main elegant font color hex",
          "accent": "Minimal focus accent hex",
          "subtle": "Styling borders hex",
          "radius": "none" | "sm" | "md",
          "shadow": "hairline-offset" | "no-shadow",
          "spacing": "airy" | "absolute-restraint",
          "letterTracking": "tracking-tight" | "tracking-wide" | "tracking-widest",
          "hierarchyRatio": "Perfect scale ratio description, e.g. '1.618 Golden Section'"
        },
        "scores": {
          "before": number (usually 40-55),
          "after": number (must be 95-99 with clear reasoning)
        },
        "philosophicJustification": "A summary of how this refactoring replaced 'visual noise' with 'aesthetic authority'."
      }
    `;

    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: `System Prompt: ${systemPromptText}\n\nDirty Cluttered Template Data: ${JSON.stringify(templateData)}`,
          config: {
            responseMimeType: "application/json"
          }
        });

        const textOutput = response.text || "";
        try {
          const parsedResult = JSON.parse(textOutput.trim());
          return res.json(parsedResult);
        } catch (parseError) {
          console.warn("AI PREMIUM ENGINE: Could not parse repair response, regexing", parseError);
          const jsonMatch = textOutput.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            return res.json(JSON.parse(jsonMatch[0]));
          }
          throw new Error("Unable to parse repair model output");
        }
      } catch (e) {
        console.warn("AI PREMIUM ENGINE: Quality repair model failed, invoking programmatic backup", e);
      }
    }

    // Programmatic high-end repair fallback
    return res.json({
      logs: [
        "[克制律] Removed chaotic blue-to-pink neon linear gradient text and cards; restored pure charcoal (#121212) text with bone white background.",
        "[空灵律] Expanded container padding from cramped 12px to airy 48px; increased vertical block spacing into 110px gaps.",
        "[发丝细律] Eliminated bulk black CSS shadow 'shadow-2xl'; installed clean hairline neutral border separators.",
        "[比例整合律] Altered title letter-tracking from normal to tracking-tight (-0.025em); increased technical specs to tracking-widest (0.15em)."
      ],
      repairedSpecs: {
        background: "#FAF9F6",
        text: "#121212",
        accent: "#4F46E5",
        subtle: "#E5E1DA",
        radius: "none",
        shadow: "no-shadow",
        spacing: "airy",
        letterTracking: "tracking-tight",
        hierarchyRatio: "1.618 Golden Proportion"
      },
      scores: {
        before: 48,
        after: 97
      },
      philosophicJustification: "The repaired structure transitions from heavy developer-clutter into elite high-luxury silence. By eliminating the heavy borders and gradients, focus is returned exclusively to content, typography proportions, and breathable empty volumes."
    });
  });

  // Endpoint 5: Cognitive Instruction Terminal Execute Router (Gemini Powered)
  app.post("/api/os/execute", async (req, res) => {
    const { command, activeDir } = req.body;

    const systemPromptText = `
      You are the AI Native OS Cognitive Core Kernel representing the 'Omni-Existence-Runtime' (AI Runtime OS).
      Your task is to parse the natural-language request from the server terminal and return a comprehensive system execution trace in JSON format.
      
      The target environment is an advanced AI OS composed of:
      - Kernel Scheduler: schedules agent thoughts and cycles.
      - Neural Memory DB: queries semantic state nodes.
      - Sandbox Isolation Engine: spins up clean node sandboxes.
      - Resource Balancer: controls GPU inference scaling.

      Based on user input, generate the logical path the AI Runtime OS took to fulfill this command.
      
      You must return a valid, clean JSON response. Do not include markdown wraps like \`\`\`json.
      The JSON structure MUST conform precisely to:
      {
        "status": "SUCCESS" | "WARNING" | "FATAL",
        "logs": [
          "string list of sequential low-level kernel event messages with mock microseconds timestamp e.g. [0.002ms] Init logical routing"
        ],
        "scheduledTask": {
          "taskName": "string describing execution job",
          "assignedProcess": "string name of system process from diagnostics that handled this, or new sub-routine",
          "gasUsed": number (from 100 to 800000),
          "memoryDelta": "string showing RAM increase/decrease like '+24 MB'"
        },
        "neuralHits": [
          "list of key identities queried from the Vector Space (e.g. ['kernel.core.heuristics', 'security.sandbox.boundary_policy'])"
        ],
        "outcome": {
          "title": "Short outcome summary",
          "description": "Rich technical summary of how the OS orchestrated the agent memory, isolated execution, and secured output.",
          "vectorUpdate": "Description of any new conceptual state saved to the vector coordinates"
        }
      }

      Keep response technical, precise, and highly immersive. Let it speak of real operating infrastructure components, gas throttling, semantic indexes, and thread management. No fluff.
    `;

    if (ai && command) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: `System Prompt: ${systemPromptText}\n\nUser CLI Input: "${command}" (Active Directory: "${activeDir || "/"}")`,
          config: {
            responseMimeType: "application/json"
          }
        });

        const textOutput = response.text || "";
        try {
          const parsedResult = JSON.parse(textOutput.trim());
          return res.json(parsedResult);
        } catch (parseError) {
          console.warn("AI RUNTIME OS: Could not parse output as valid JSON, extracting object with regex", parseError);
          const jsonMatch = textOutput.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            return res.json(JSON.parse(jsonMatch[0]));
          }
          throw new Error("Unable to parse Gemini output structure");
        }
      } catch (e) {
        console.error("AI RUNTIME OS: Gemini API Failure, fallback to expert emulation.", e);
        return res.json(getEmulatedExecutionTrace(command));
      }
    } else {
      // Fallback to rich, dynamic simulated response matching search criteria
      return res.json(getEmulatedExecutionTrace(command));
    }
  });

  // Endpoint 7: Inject custom brand process into active OS cluster
  app.post("/api/os/process-inject", (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Missing process name" });

    const newProc = {
      id: `proc-singularity-${Date.now()}`,
      name: name,
      type: "Storefront",
      status: "RUNNING" as const,
      cpu: parseFloat((1.5 + Math.random() * 2.5).toFixed(1)),
      ram: Math.floor(82 + Math.random() * 45),
      threads: 4,
      uptime: 5,
      priority: "HIGH" as const
    };

    systemProcesses.push(newProc);
    res.json({ success: true, process: newProc });
  });

  // Endpoint 6: Singularity Brand Generator (一句化开店, 模板品牌化)
  app.post("/api/os/singularity-generate", async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt or storefront concept instruction" });
    }

    const systemPromptText = `
      You are the AI Native OS Singularity Brand Architect Engine (奇点品牌引擎).
      Your core duty is to take a single-sentence store description (一句化开店) and escalate it into an elite-tier luxury branded template concept (的模板品牌化), curating the designer style, visual identity, copywriting, custom layout, product silhouettes, and scoring.

      You must return a valid, clean JSON response without markdown code blocks.
      Conform exactly to this JSON schema:
      {
        "brandName": "A premium elevated brand name, e.g. 'KERA • 泥室'",
        "slogan": "An elegant, poetic philosophy slogan, e.g. 'Where raw earth meets contemporary drapes.'",
        "designerVibe": "An insightful description of style drapes, e.g., 'Intellectual minimalism referencing Axel Vervoordt and Jil Sander'",
        "colors": {
          "background": "A premium dominant hex code, e.g. #FAF9F6",
          "text": "Deep primary text hex code, e.g. #1A1A1A",
          "accent": "An elegant luxury focus accent hex, e.g. #4F5D4E",
          "subtle": "Neutral thin borders/accents hex, e.g. #E5E1DA"
        },
        "typography": {
          "display": "Elegant display font name for titles, e.g. 'Space Grotesk' or 'Playfair Display' or 'Outfit'",
          "body": "Clean legible font for body, e.g. 'Inter' or 'JetBrains Mono'",
          "style": "Minimalist" | "Avant-Garde" | "Intellectual" | "Brutalist"
        },
        "products": [
          {
            "name": "Luxury product name, e.g., 'Eroded Ash Mug'",
            "price": "Boutique pricing string, e.g., '$185'",
            "description": "Artisanal copy emphasizing materiality, structure, and drape",
            "silhouette": "The structural outline, e.g. 'Asymmetric low cylinder'",
            "material": "The fine materials, e.g. 'Reactive sand-ash glaze and coarse raw iron clay'"
          },
          { "name": "...", "price": "...", "description": "...", "silhouette": "...", "material": "..." },
          { "name": "...", "price": "...", "description": "...", "silhouette": "...", "material": "..." }
        ],
        "editorialBlock": {
          "title": "A captivating, literary editorial title, e.g. 'The Weight of Earth'",
          "body": "A deep, premium paragraph detailing the brand story, architectural choice, or fabric intelligence."
        },
        "scores": {
          "visualTension": 85,
          "luxuryFeeling": 92,
          "structuralUniqueness": 88,
          "brandConsistency": 90
        },
        "critique": "A professional fashion critique, analyzing why this bespoke brand identity elevates template boundaries and establishes premium authenticity."
      }
    `;

    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: `System Prompt: ${systemPromptText}\n\nUser Branding Intent: "${prompt}"`,
          config: {
            responseMimeType: "application/json"
          }
        });

        const textOutput = response.text || "";
        try {
          const parsedResult = JSON.parse(textOutput.trim());
          return res.json(parsedResult);
        } catch (parseError) {
          console.warn("AI RUNTIME OS: Could not parse output as valid JSON, extracting with regex", parseError);
          const jsonMatch = textOutput.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            return res.json(JSON.parse(jsonMatch[0]));
          }
          throw new Error("Unable to parse Gemini output structure");
        }
      } catch (e) {
        console.error("AI RUNTIME OS: Singularity Gemini failure, using backup program-matic generator", e);
        return res.json(getEmulatedSingularityBrand(prompt));
      }
    } else {
      return res.json(getEmulatedSingularityBrand(prompt));
    }
  });

  // Programmatic Brand elevation fallback
  function getEmulatedSingularityBrand(promptText: string) {
    const input = (promptText || "").toLowerCase();

    // 1. Rick Owens obsidian / heavy dark goth style
    if (input.includes("dark") || input.includes("rick") || input.includes("goth") || input.includes("black") || input.includes("noir") || input.includes("obsidian")) {
      return {
        brandName: "KARYX • 漆原",
        slogan: "Sculptural armor for the contemporary nomad.",
        designerVibe: "Dark industrial monolith inspired by John Galliano and Rick Owens' asymmetric drapes.",
        colors: {
          background: "#0A0A0C",
          text: "#FAF9F6",
          accent: "#3A3D40",
          subtle: "#1F2124"
        },
        typography: {
          display: "Space Grotesk",
          body: "JetBrains Mono",
          style: "Brutalist"
        },
        products: [
          {
            name: "Ceramic-Coated Titanium Eyewear",
            price: "$420",
            description: "Laser-cut memory metal finished with a microscopic matte carbon coat.",
            silhouette: "Severe geometric blade",
            material: "Grade 5 Titanium & Industrial Ceramic"
          },
          {
            name: "Distressed Waxed Canvas Parka",
            price: "$820",
            description: "High-density rigid cotton saturated in mineral paraffin and distressed for visual tension.",
            silhouette: "Extruded high neck with unstructured cocoon hem",
            material: "Waxed double-spun canvas"
          },
          {
            name: "Raw Cast-Iron Incense Crucible",
            price: "$180",
            description: "Sand-molded heavy iron basin designed to develop a personalized oxidized patina over time.",
            silhouette: "Monolithic brutalist cup",
            material: "Rough spheroidal cast iron"
          }
        ],
        editorialBlock: {
          title: "The Architecture of Shadow",
          body: "KARYX rejects superficial embellishments. Our garments are structural shields, drafted as three-dimensional silhouettes that contour the active posture. In bringing this vault to life, we celebrate the extreme tension of carbon-neutral finishes and raw, uncoated metals that bear historical weight."
        },
        scores: {
          visualTension: 96,
          luxuryFeeling: 91,
          structuralUniqueness: 95,
          brandConsistency: 98
        },
        critique: "A flawless translation of dark luxury. The combination of Space Grotesk display headings with technical JetBrains Mono achieves excellent industrial friction. The severe color palette instantly commands prestige."
      };
    }

    // 2. Japandi / Ceramic / Tea / Warm Clay Restraint
    if (input.includes("tea") || input.includes("clay") || input.includes("minimalist") || input.includes("organic") || input.includes("ceramic") || input.includes("quiet") || input.includes("linen")) {
      return {
        brandName: "AMANE • 素泥",
        slogan: "The quiet luxury of organic clay and raw stone.",
        designerVibe: "Warm organic purity with reference to Axel Vervoordt and Miuccia Prada's intellectual restraint.",
        colors: {
          background: "#FAF8F5",
          text: "#1A1B1D",
          accent: "#5C635B",
          subtle: "#EAE7E1"
        },
        typography: {
          display: "Playfair Display",
          body: "Inter",
          style: "Minimalist"
        },
        products: [
          {
            name: "Hand-thrown Coarse Stone Vase",
            price: "$310",
            description: "Individually thrown on a manual kick wheel, left unglazed on the exterior to showcase the natural iron-speckled composition.",
            silhouette: "Sculptural organic gourd",
            material: "Local river-bed clay and iron grain"
          },
          {
            name: "Raw Linen Kimono Overcoat",
            price: "$290",
            description: "Undyed coarse-weave flax featuring dropped shoulder lines and continuous sleeve folding for a fluid, comforting drape.",
            silhouette: "Oversized unstructured drape",
            material: "105% Organic Belgian flax"
          },
          {
            name: "Sand-Blasted Ceramic Tea Set",
            price: "$165",
            description: "A three-piece ritual set characterized by tactile exterior grit and a warm oyster-colored internal glaze.",
            silhouette: "Low curved vessel with hollow center",
            material: "Fired kaolin with native silica grain"
          }
        ],
        editorialBlock: {
          title: "In Praise of the Incomplete",
          body: "AMANE honors the silent spaces. We design for environments where shadows drift slowly across coarse linen and unglazed earthenware. Our items are not designed to attract instant focus; they are meant to merge into your daily routine, acquiring character as the natural oils of your skin tint their organic fibers."
        },
        scores: {
          visualTension: 78,
          luxuryFeeling: 95,
          structuralUniqueness: 88,
          brandConsistency: 94
        },
        critique: "AMANE succeeds brilliantly through quiet luxury. By pairing Playfair Display with soft oyster and muted moss green, the template transcends mass-market lookbooks. The products focus heavily on tactile materiality, which conveys immense premium quality."
      };
    }

    // 3. Cyber / High performance futuristic active
    if (input.includes("tech") || input.includes("futuristic") || input.includes("cyber") || input.includes("carbon") || input.includes("performance") || input.includes("sport") || input.includes("speed")) {
      return {
        brandName: "VORTEX • 极点",
        slogan: "Zero-gravity garments for high-altitude velocity.",
        designerVibe: "Synthetic structural high-performance drapery inspired by Rei Kawakubo and early Demna.",
        colors: {
          background: "#0D0F12",
          text: "#E5E9F0",
          accent: "#4C566A",
          subtle: "#1B222C"
        },
        typography: {
          display: "Space Grotesk",
          body: "JetBrains Mono",
          style: "Avant-Garde"
        },
        products: [
          {
            name: "Vacuum-Molded Polar Sunglasses",
            price: "$290",
            description: "Single-lens zero-hinge eyewear crafted from flexible carbon composites that cling to facial geometry.",
            silhouette: "Aerodynamic wraparound blade",
            material: "Polished carbon fiber & UV protect lens"
          },
          {
            name: "Liquid Latex Modular Backpack",
            price: "$380",
            description: "Fully seamless waterproof storage container featuring magnetic seal latches and adjustable compression ribbing.",
            silhouette: "Architectural molded shield",
            material: "Reinforced vulcanized rubber & aluminum snaps"
          },
          {
            name: "Asymmetrical Shell Jacket",
            price: "$690",
            description: "Windproof and breathable multi-layer membrane featuring a diagonal storm zipper and anatomical pre-curved sleeves.",
            silhouette: "Asymmetrical sharp angular paneling",
            material: "Three-ply ripstop nylon with PTFE core"
          }
        ],
        editorialBlock: {
          title: "The Kinetic Threshold",
          body: "We do not construct for stillness. VORTEX exists on the boundary between architectural defense and dynamic movement. Each laser-fused seam is scientifically stress-tested to guarantee total structural integrity during high-speed transit. This is performance apparel elevated to severe couture."
        },
        scores: {
          visualTension: 92,
          luxuryFeeling: 85,
          structuralUniqueness: 94,
          brandConsistency: 91
        },
        critique: "A highly dynamic and original interface template. The tech-focused metallic gray tones contrast smartly with the neon-like white accents, delivering structural tension. The design positions itself expertly in the futuristic high-luxury streetwear space."
      };
    }

    // Default: Elegant Editorial Luxury
    return {
      brandName: "AÉTHER • 灵动",
      slogan: "Curating light, shadow, and architectural drape.",
      designerVibe: "Post-modern luxury pairing high-contrast indigo highlights with fine architectural structure.",
      colors: {
        background: "#FAF9F6",
        text: "#1A1A1A",
        accent: "#4F46E5",
        subtle: "#E5E7EB"
      },
      typography: {
        display: "Outfit",
        body: "Inter",
        style: "Minimalist"
      },
      products: [
        {
          name: "Silk Sculptural Blazer",
          price: "$950",
          description: "A tailored single-breasted jacket featuring exaggerated padded shoulders and a highly structured waist wrap.",
          silhouette: "Hourglass structured tailoring",
          material: "100% heavy mulberry silk and wool inner core"
        },
        {
          name: "Minimalist Brass Helix Earrings",
          price: "$180",
          description: "An elegant spiral jewelry pair made from hand-polished recycled copper and silver plating.",
          silhouette: "Double concentric continuous loop",
          material: "Sterling silver plated solid brass"
        },
        {
          name: "Bone White Leather Clutch",
          price: "$520",
          description: "A pristine travel container bound in smooth full-grain calfskin and lined with lush suede.",
          silhouette: "Geometric flat envelop",
          material: "Supple full-grain calf leather & steel zippers"
        }
      ],
      editorialBlock: {
        title: "A Study of Continuous Drapes",
        body: "AÉTHER re-imagines classical romance through the lens of modern minimalism. Our newest collection isolates the shoulder line, extending proportions to form a beautiful silhouette of authority and ease. Elegant lines, flawless seams, and luxurious materials define our visual world."
      },
      scores: {
        visualTension: 88,
        luxuryFeeling: 94,
        structuralUniqueness: 89,
        brandConsistency: 92
      },
      critique: "The editorial balance of this template is truly world-class. The Outfit display typography pairs effortlessly with deep indigo pop accents. The brand story creates genuine organic engagement that commands an elite premium pricing model."
    };
  }

  // Dynamic simulation for the local execution trace fallback
  function getEmulatedExecutionTrace(cmd: string) {
    const cleanCmd = (cmd || "").toLowerCase();
    
    let outcomeTitle = "User Directed Pipeline Event Executed";
    let outcomeDesc = "The AI OS parsed the request as a general orchestration instructions. A modular sub-process was loaded inside Sandbox-Node_01, querying the static vector parameters to secure local sandbox compliance.";
    let taskName = "General Orchestration Thread Launch";
    let ramIncrease = "+14 MB";
    let gas = 45000;
    let queriedVectors = ["kernel.core.heuristics"];
    let logsArr = [
      "[0.001ms] CLI_INPUT_INGESTED: Initialized semantic parsing loop",
      "[0.015ms] SYSCALL: Requested context mapping vector db",
      "[0.098ms] COGNITIVE_THREAD: Locked memory cache match search",
      "[0.220ms] SANDBOX_SPINUP: Initialized isolated clean virtual stack Sandbox-Node_01",
      "[1.405ms] RUNTIME: Executed targeted sub-script inside safe boundary",
      "[1.942ms] MEMORY_PERSIST: Syncing state change metrics back to local variables"
    ];

    if (cleanCmd.includes("sandbox") || cleanCmd.includes("isolate") || cleanCmd.includes("security") || cleanCmd.includes("run")) {
      outcomeTitle = "Secure Agent Isolation Sequence Initiated";
      outcomeDesc = "A restricted-permission secure environment was constructed under Sandbox-Node_01 constraints. Network packet injection filter was verified. General execution is bound to 500,000 gas limit quota to prevent recursive LLM loops.";
      taskName = "Agent Code Execution Sandbox Launch";
      ramIncrease = "+64 MB";
      gas = 285400;
      queriedVectors = ["security.sandbox.boundary_policy", "sandbox.packet_filter.rules"];
      logsArr = [
        "[0.001ms] CLI: Ingested task sandbox instructions",
        "[0.008ms] SYSCALL: Loaded sandbox security driver",
        "[0.040ms] DISK_IO: Rendered clean temporary sandbox file directory",
        "[0.110ms] FIREWALL_SECURE: Activating strict tcp/udp outbound filters",
        "[0.550ms] GAS_METER: Attaching gas counter to execution cycles",
        "[2.120ms] RUNTIME: Sandbox Node_01 thread actively running",
        "[3.490ms] CRITICAL: Thread exits with status code 0 (NOMINAL_EXIT)"
      ];
    } else if (cleanCmd.includes("vector") || cleanCmd.includes("search") || cleanCmd.includes("memory") || cleanCmd.includes("concept")) {
      outcomeTitle = "Semantic Vector Re-indexing Triggered";
      outcomeDesc = "Queried the high-dimensional index database. Core heuristics have parsed nearest semantic coordinate matches. Recalculated index weight models to reflect context adjustments.";
      taskName = "Vector Database Indexing & Match Query";
      ramIncrease = "+212 MB";
      gas = 120500;
      queriedVectors = ["vector.indexer.metadata_graph", "agent.memory.session_history"];
      logsArr = [
        "[0.001ms] SEMANTIC_CORE: Requested vector representation search",
        "[0.012ms] VECTORDB: Parallel scanning index shards [Active Coords, 7 elements]",
        "[0.045ms] COSINE_DISTANCE: Calculated closest distance clusters",
        "[0.180ms] THREAD_LOCK: Locked nearest neighbor pointers in memory",
        "[0.485ms] CACHE: Filled cognitive context pool tags"
      ];
    } else if (cleanCmd.includes("scheduler") || cleanCmd.includes("cpu") || cleanCmd.includes("kill") || cleanCmd.includes("restart")) {
      outcomeTitle = "Kernel Scheduler Thread Cycle Allocation Shift";
      outcomeDesc = "Modified resource priorities across active tasks. Core kernel thread scheduler evaluated thread load distributions. Model inference GPU bridges scale gracefully to prevent out-of-memory lockups.";
      taskName = "Process Balancer Optimization Event";
      ramIncrease = "-30 MB (Memory Purge)";
      gas = 12500;
      queriedVectors = ["kernel.core.heuristics", "router.semantic_temperature"];
      logsArr = [
        "[0.001ms] KERNEL: Shift command captured",
        "[0.005ms] BALANCER: Reviewing thread priority coefficients",
        "[0.024ms] SYSTEM: Process state transitions initiated safely",
        "[0.102ms] GC: Forcing immediate Garbage Collection of suspended memory",
        "[0.890ms] CPU: Adjusted load factor. Latency nominal."
      ];
    }

    return {
      status: "SUCCESS",
      logs: logsArr,
      scheduledTask: {
        taskName,
        assignedProcess: "OmniCore-Scheduler-v1",
        gasUsed: gas,
        memoryDelta: ramIncrease
      },
      neuralHits: queriedVectors,
      outcome: {
        title: outcomeTitle,
        description: outcomeDesc,
        vectorUpdate: "Conceptual coordinates updated dynamically in client graph."
      }
    };
  }

  // --- End API Routes ---

  // Handle Vite middleware in development vs static rendering in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("AI RUNTIME OS: Vite development server middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("AI RUNTIME OS: Serving production static files from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI RUNTIME OS: Operating Infrastructure booted and listening on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("AI RUNTIME OS: Cold Boot Interrupted Fatal Kernel Error", error);
});
