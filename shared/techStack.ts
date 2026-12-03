export type TechCategory =
  | "all"
  | "ai-agents"
  | "data-retrieval"
  | "frameworks"
  | "cloud-devops";

export type TechItem = {
  id: string;
  name: string;
  category: "ai-agents" | "data-retrieval" | "frameworks" | "cloud-devops";
  categoryLabel: string;
  role: string;
  description: string;
  brandColor: string;
  experienceLevel: "Production" | "Advanced" | "Core";
  projects?: { name: string; slug: string }[];
};

export const TECH_CATEGORIES: { id: TechCategory; label: string }[] = [
  { id: "all", label: "All Verified Stack" },
  { id: "ai-agents", label: "AI, Agents & Evals" },
  { id: "data-retrieval", label: "Retrieval & Data" },
  { id: "frameworks", label: "Backend & Security" },
  { id: "cloud-devops", label: "Frontend & DevOps" },
];

export const TECH_STACK: TechItem[] = [
  // AI, Agents & Evals
  {
    id: "gemini",
    name: "Google Gemini & GenAI SDK",
    category: "ai-agents",
    categoryLabel: "Foundation Models",
    role: "Grounded Generation, Routing & Failover",
    description:
      "Gemini 2.5 Flash & 3.1 Flash Lite with Google Search grounding, structured outputs, fallback chains, and gemini-embedding-2-preview.",
    brandColor: "#4E88F5",
    experienceLevel: "Production",
    projects: [
      { name: "FinSight", slug: "finsight" },
      { name: "AI Code Review Agent", slug: "ai-code-review-agent" },
      { name: "Factscope AI", slug: "factscope-ai" },
    ],
  },
  {
    id: "crewai",
    name: "CrewAI & LangChain",
    category: "ai-agents",
    categoryLabel: "Agent Orchestration",
    role: "Bounded Multi-Agent Crews & LCEL",
    description:
      "Multi-agent review crews with bounded tool loops, opt-in cross-model adversarial critique, and LCEL RAG retrieval pipelines.",
    brandColor: "#FF4B4B",
    experienceLevel: "Production",
    projects: [
      { name: "AI Code Review Agent", slug: "ai-code-review-agent" },
      { name: "FinSight", slug: "finsight" },
    ],
  },
  {
    id: "mcp",
    name: "Model Context Protocol (MCP)",
    category: "ai-agents",
    categoryLabel: "Open Protocol",
    role: "Secure MCP Gateway & 8-Tool MCP Server",
    description:
      "mcp-secure-db puts 6 independent guardrails between MCP clients and SQL databases; AI Code Review Agent exposes SAST scans, governance rules, Tree-Sitter impacted callers and test generation to Claude Code & Cursor.",
    brandColor: "#D97706",
    experienceLevel: "Production",
    projects: [
      { name: "mcp-secure-db", slug: "mcp-secure-db" },
      { name: "AI Code Review Agent", slug: "ai-code-review-agent" },
    ],
  },
  {
    id: "ragas",
    name: "RAGAS, DeepEval & Deterministic Evals",
    category: "ai-agents",
    categoryLabel: "AI Evaluation",
    role: "Dual-Track Quality & Security Harnesses",
    description:
      "LLM-as-judge (RAGAS Answer Relevancy 0.894, Faithfulness 0.850; DeepEval G-Eval) paired with quota-free cosine/BM25/ROUGE-L & regression gates.",
    brandColor: "#9333EA",
    experienceLevel: "Production",
    projects: [
      { name: "FinSight", slug: "finsight" },
      { name: "AI Code Review Agent", slug: "ai-code-review-agent" },
    ],
  },

  // Retrieval & Data
  {
    id: "chromadb",
    name: "ChromaDB + SQLite FTS5 (RRF)",
    category: "data-retrieval",
    categoryLabel: "Hybrid Retrieval",
    role: "Dense + BM25 Reciprocal Rank Fusion",
    description:
      "Role-partitioned ChromaDB cosine search fused with SQLite WAL/FTS5 BM25 keyword retrieval using Reciprocal Rank Fusion (k=60).",
    brandColor: "#F97316",
    experienceLevel: "Production",
    projects: [{ name: "FinSight", slug: "finsight" }],
  },
  {
    id: "cohere",
    name: "Cohere Rerank v3",
    category: "data-retrieval",
    categoryLabel: "Neural Reranking",
    role: "Cross-Encoder Context Reranking",
    description:
      "Optional second-stage cross-encoder scoring (rerank-english-v3.0) promoting the top-6 highest-signal passages with graceful RRF fallback.",
    brandColor: "#3949AB",
    experienceLevel: "Production",
    projects: [{ name: "FinSight", slug: "finsight" }],
  },
  {
    id: "duckdb",
    name: "DuckDB In-Memory Sandbox",
    category: "data-retrieval",
    categoryLabel: "Analytical SQL",
    role: "Isolated NL-to-SQL Execution",
    description:
      "In-memory DuckDB sandbox (`enable_external_access=False`, 256MB cap, 10s interrupt timer, 1,000-row limit) with automatic SQL -> RAG fallback.",
    brandColor: "#EAB308",
    experienceLevel: "Production",
    projects: [{ name: "FinSight", slug: "finsight" }],
  },
  {
    id: "redis",
    name: "Redis 7 Role-Scoped Cache",
    category: "data-retrieval",
    categoryLabel: "Caching & Resilience",
    role: "Sub-20ms Streaming Replay",
    description:
      "Multi-tier Redis 7 + in-memory cache using SHA-256 role-isolated keys (`finsight:query:{role}:{digest}`), 300s TTL, and upload invalidation.",
    brandColor: "#DC2626",
    experienceLevel: "Production",
    projects: [{ name: "FinSight", slug: "finsight" }],
  },

  // Backend & Security
  {
    id: "python",
    name: "Python 3.10–3.13 & FastAPI",
    category: "frameworks",
    categoryLabel: "Core Backend",
    role: "Async Streaming APIs & Workers",
    description:
      "Typed FastAPI + Uvicorn services with Pydantic validation, SSE & NDJSON token streaming, durable SQLite job queues, and Pytest harnesses.",
    brandColor: "#05998B",
    experienceLevel: "Core",
    projects: [
      { name: "AI Code Review Agent", slug: "ai-code-review-agent" },
      { name: "FinSight", slug: "finsight" },
    ],
  },
  {
    id: "tree-sitter",
    name: "Tree-Sitter Polyglot AST",
    category: "frameworks",
    categoryLabel: "Static Analysis",
    role: "6-Language Call & Taint Graphs",
    description:
      "Cross-file symbol resolution and impacted-caller blast radius across Python, TypeScript, JavaScript, Go, Java, and Rust.",
    brandColor: "#00ADD8",
    experienceLevel: "Production",
    projects: [{ name: "AI Code Review Agent", slug: "ai-code-review-agent" }],
  },
  {
    id: "semgrep",
    name: "Semgrep, Bandit, Ruff & SARIF",
    category: "frameworks",
    categoryLabel: "AppSec Tooling",
    role: "Deterministic Security & CI Gates",
    description:
      "Layered static analysis, Trojan Source / slopsquatting shields, OASIS SARIF 2.1.0 export, and zero-cost `.code-review.yaml` governance.",
    brandColor: "#4A90E2",
    experienceLevel: "Production",
    projects: [{ name: "AI Code Review Agent", slug: "ai-code-review-agent" }],
  },
  {
    id: "slowapi",
    name: "JWT RBAC, SlowAPI & OWASP Guards",
    category: "frameworks",
    categoryLabel: "API Security",
    role: "Defense-in-Depth Authorization",
    description:
      "HS256 JWT + live DB role re-fetch, SlowAPI tiered limits (/login 5/min, /upload-docs 10/min, /chat 30/min), and 20 OWASP security tests.",
    brandColor: "#E11D48",
    experienceLevel: "Production",
    projects: [{ name: "FinSight", slug: "finsight" }],
  },

  // Frontend & DevOps
  {
    id: "react",
    name: "React 19, TypeScript & Tailwind v4",
    category: "cloud-devops",
    categoryLabel: "Frontend Engineering",
    role: "Streaming Workbenches & SPAs",
    description:
      "Live annotated code viewers, interactive SVG blast-radius graphs, progressive NDJSON chat interfaces, and Electron 36 desktop packaging.",
    brandColor: "#61DAFB",
    experienceLevel: "Core",
    projects: [
      { name: "AI Code Review Agent", slug: "ai-code-review-agent" },
      { name: "FinSight", slug: "finsight" },
      { name: "Factscope AI", slug: "factscope-ai" },
    ],
  },
  {
    id: "docker",
    name: "Docker Compose & Hardened Containers",
    category: "cloud-devops",
    categoryLabel: "Containerization",
    role: "Reproducible Self-Hosted Stacks",
    description:
      "Multi-stage Docker builds with non-root UID 10001, read-only root FS, `cap_drop: ALL`, Caddy automatic TLS, and persistent volumes.",
    brandColor: "#2496ED",
    experienceLevel: "Production",
    projects: [
      { name: "mcp-secure-db", slug: "mcp-secure-db" },
      { name: "AI Code Review Agent", slug: "ai-code-review-agent" },
      { name: "FinSight", slug: "finsight" },
    ],
  },
  {
    id: "github-actions",
    name: "GitHub Actions, CI Gates & Webhooks",
    category: "cloud-devops",
    categoryLabel: "CI/CD & Automation",
    role: "Reusable Action & Signed Gates",
    description:
      "Reusable GitHub Action, Python 3.10–3.13 CI matrix, mypy, pip-audit, Gitleaks secret scanning, Playwright E2E, and PR slash commands.",
    brandColor: "#2088FF",
    experienceLevel: "Production",
    projects: [
      { name: "AI Code Review Agent", slug: "ai-code-review-agent" },
      { name: "FinSight", slug: "finsight" },
    ],
  },
  {
    id: "pandas",
    name: "Pandas, Tableau & Microsoft Azure ML",
    category: "cloud-devops",
    categoryLabel: "Data & Cloud ML",
    role: "Telemetry Pipelines & Risk Analytics",
    description:
      "Processed ~1M NOAA lightning-strike telemetry records into Tableau risk heatmaps and operational recommendations at ATS AI Lab.",
    brandColor: "#38A169",
    experienceLevel: "Advanced",
  },
];
