/**
 * AI RUNTIME OS - Shared System Types
 * Core schemas for system processes, neural memory vectors, and isolation runtimes.
 */

export interface SystemHardware {
  cpuTotal: number;
  ramUsed: number;
  ramTotal: number;
  diskUsed: number;
  latencyMs: number;
  gpuLoadUsed: number;
  timestamp: string;
}

export interface SystemProcess {
  id: string;
  name: string;
  type: string;
  status: "RUNNING" | "SUSPENDED" | "IDLE";
  cpu: number;
  ram: number;
  threads: number;
  uptime: number; // in seconds
  priority: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
}

export interface SystemVariables {
  semanticTemperature: number;
  maxStepsQuota: number;
  networkEnforceStrict: boolean;
  activeSandboxGasLimit: number;
  memoryPurgePolicy: string;
}

export interface VectorMemory {
  key: string;
  tags: string[];
  coords: [number, number];
  tokens: number;
  summary: string;
  similarity?: number;
}

export interface ExecutionTrace {
  status: "SUCCESS" | "WARNING" | "FATAL";
  logs: string[];
  scheduledTask: {
    taskName: string;
    assignedProcess: string;
    gasUsed: number;
    memoryDelta: string;
  };
  neuralHits: string[];
  outcome: {
    title: string;
    description: string;
    vectorUpdate?: string;
  };
}

export interface SandboxEvent {
  timestamp: string;
  type: "SYSCALL" | "NETWORK" | "FILE_WRITE" | "GAS_CONSUMP" | "SECURITY_BLOCK";
  message: string;
  level: "INFO" | "WARN" | "DENIED";
}

export interface SingularityProduct {
  name: string;
  price: string;
  description: string;
  silhouette: string;
  material: string;
}

export interface SingularityBrand {
  brandName: string;
  slogan: string;
  designerVibe: string;
  colors: {
    background: string;
    text: string;
    accent: string;
    subtle: string;
  };
  typography: {
    display: string;
    body: string;
    style: "Minimalist" | "Avant-Garde" | "Intellectual" | "Brutalist";
  };
  products: SingularityProduct[];
  editorialBlock: {
    title: string;
    body: string;
  };
  scores: {
    visualTension: number;
    luxuryFeeling: number;
    structuralUniqueness: number;
    brandConsistency: number;
  };
  critique: string;
}

