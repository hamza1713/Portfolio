export type ModelKey =
  | "gemini-flash"
  | "claude-sonnet"
  | "gpt-4o-mini"
  | "gemini-pro";

export type ArchitectureKey = "rag" | "multi-agent" | "fact-check";

export type ModelConfig = {
  id: ModelKey;
  name: string;
  provider: string;
  inputPerMillion: number; // in USD
  outputPerMillion: number; // in USD
  avgTtftMs: number; // Time to first token
  tokensPerSecond: number;
};

export const MODELS: Record<ModelKey, ModelConfig> = {
  "gemini-flash": {
    id: "gemini-flash",
    name: "Gemini 2.5 Flash",
    provider: "Google",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    avgTtftMs: 320,
    tokensPerSecond: 140,
  },
  "gpt-4o-mini": {
    id: "gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "OpenAI",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    avgTtftMs: 420,
    tokensPerSecond: 110,
  },
  "claude-sonnet": {
    id: "claude-sonnet",
    name: "Claude 3.7 Sonnet",
    provider: "Anthropic",
    inputPerMillion: 3.0,
    outputPerMillion: 15.0,
    avgTtftMs: 760,
    tokensPerSecond: 85,
  },
  "gemini-pro": {
    id: "gemini-pro",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    inputPerMillion: 1.25,
    outputPerMillion: 10.0,
    avgTtftMs: 850,
    tokensPerSecond: 95,
  },
};

export type ArchitectureConfig = {
  id: ArchitectureKey;
  title: string;
  description: string;
  avgContextTokens: number;
  avgOutputTokens: number;
  retrievalLatencyMs: number;
  docsCount: number;
  storageMbPer10kDocs: number;
};

export const ARCHITECTURES: Record<ArchitectureKey, ArchitectureConfig> = {
  rag: {
    id: "rag",
    title: "Enterprise RAG + 3-Layer RBAC",
    description:
      "Hybrid ChromaDB + FTS5 BM25 retrieval, pre-LLM role guard, and grounded synthesis.",
    avgContextTokens: 3200,
    avgOutputTokens: 380,
    retrievalLatencyMs: 140,
    docsCount: 25000,
    storageMbPer10kDocs: 48,
  },
  "multi-agent": {
    id: "multi-agent",
    title: "Deterministic + Multi-Agent Code Review",
    description:
      "Zero-cost AST/SAST pre-scan, Tree-Sitter call graph context, and bounded review crew.",
    avgContextTokens: 7500,
    avgOutputTokens: 1600,
    retrievalLatencyMs: 60,
    docsCount: 5000,
    storageMbPer10kDocs: 15,
  },
  "fact-check": {
    id: "fact-check",
    title: "Claim Verification & Search Grounding",
    description:
      "Atomic claim extraction, live Google Search grounding, and 3-tier failover.",
    avgContextTokens: 4800,
    avgOutputTokens: 550,
    retrievalLatencyMs: 280,
    docsCount: 15000,
    storageMbPer10kDocs: 30,
  },
};

export type EstimatorInput = {
  architecture: ArchitectureKey;
  model: ModelKey;
  monthlyQueries: number;
  cacheHitPercent: number; // 0 to 100
};

export type EstimatorResult = {
  monthlyQueries: number;
  uncachedCost: number;
  effectiveCost: number;
  monthlySavings: number;
  inputTokensMillion: number;
  outputTokensMillion: number;
  estimatedStorageMb: number;
  p95LatencyMs: number;
  cachedLatencyMs: number;
  latencyBreakdown: {
    retrievalMs: number;
    ttftMs: number;
    generationMs: number;
  };
};

export function calculateArchitectureROI(
  input: EstimatorInput
): EstimatorResult {
  const arch = ARCHITECTURES[input.architecture];
  const model = MODELS[input.model];

  const queries = Math.max(100, input.monthlyQueries);
  const cacheHitRatio = Math.min(100, Math.max(0, input.cacheHitPercent)) / 100;

  const totalInputTokens = queries * arch.avgContextTokens;
  const totalOutputTokens = queries * arch.avgOutputTokens;

  const inputTokensMillion = totalInputTokens / 1_000_000;
  const outputTokensMillion = totalOutputTokens / 1_000_000;

  const uncachedCost =
    inputTokensMillion * model.inputPerMillion +
    outputTokensMillion * model.outputPerMillion;

  // Cached requests bypass LLM generation and incur ~5% overhead for hash/embedding lookup.
  const effectiveCost =
    uncachedCost * (1 - cacheHitRatio) + uncachedCost * cacheHitRatio * 0.05;

  const monthlySavings = uncachedCost - effectiveCost;

  const estimatedStorageMb = Math.round(
    (arch.docsCount / 10_000) * arch.storageMbPer10kDocs
  );

  // Estimate streaming completion time from output token volume and throughput.
  const generationMs = Math.round(
    (arch.avgOutputTokens / model.tokensPerSecond) * 1000
  );
  const p95LatencyMs = arch.retrievalLatencyMs + model.avgTtftMs + generationMs;
  const cachedLatencyMs = Math.min(
    48,
    Math.max(14, Math.round(arch.retrievalLatencyMs * 0.14))
  );

  return {
    monthlyQueries: queries,
    uncachedCost: Number(uncachedCost.toFixed(2)),
    effectiveCost: Number(effectiveCost.toFixed(2)),
    monthlySavings: Number(monthlySavings.toFixed(2)),
    inputTokensMillion: Number(inputTokensMillion.toFixed(2)),
    outputTokensMillion: Number(outputTokensMillion.toFixed(2)),
    estimatedStorageMb,
    p95LatencyMs,
    cachedLatencyMs,
    latencyBreakdown: {
      retrievalMs: arch.retrievalLatencyMs,
      ttftMs: model.avgTtftMs,
      generationMs,
    },
  };
}
