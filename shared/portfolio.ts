export const profile = {
  name: "Hamza Ali",
  role: "AI Engineer · AI Agents, RAG & MCP",
  shortRole: "AI Engineer · AI Agents, RAG & MCP",
  headline: "I build AI agents that are safe to run on real company data.",
  location: "Lahore, Pakistan · Open to Remote (UTC+5)",
  availability: "Open to AI Engineer roles · remote worldwide or on-site in Lahore",
  email: "hamza171324@gmail.com",
  github: "https://github.com/hamza1713",
  linkedin: "https://www.linkedin.com/in/hamza-ali-ai/",
  resume: "/assets/Hamza_Ali_Resume_GenAI_Engineer.pdf",
  philosophy:
    "Security lives in code, not in prompts. I spend the time on the unglamorous parts: access control, fail-closed defaults, and 1,300+ tests that measure when the system is wrong.",
  introduction:
    "AI Engineer working end to end in Python and TypeScript: agents, RAG and text-to-SQL, plus the part most demos skip. Access control, SQL checks and PII blocking run in plain code before any model does, with tests that prove every claim.",
  now: "adding PostgreSQL onboarding and a read-only audit console to mcp-secure-db, and contributing to the MCP ecosystem.",
  challengeUrl: "https://github.com/hamza1713/hamza1713/issues/new?template=break-my-gateway.yml",
  biography:
    "AI Engineer (Python, TypeScript, FastAPI & MCP) building guardrailed AI systems since 2024: mcp-secure-db (an MCP gateway that lets AI agents query databases read-only behind 6 independent safety layers, 547 tests, published on npm), AI Code Review Agent (static analysis before a bounded 3-agent review, 8 MCP tools, 750+ tests) and FinSight (enterprise RAG + Text-to-SQL with 3-layer RBAC and 90 tests). Previously Data Science Intern at ATS AI Lab (~1M NOAA lightning telemetry records) and BS Computer Science at Abbottabad University of Science and Technology (2022–2026), with 4 DeepLearning.AI / Stanford certifications.",
  experience:
    "As an Independent AI / Full-Stack Engineer (Nov 2024 – Present), I ship complete containerized AI systems covering backend APIs, streaming React UIs, retrieval pipelines, evaluation harnesses, and CI/CD gates. Previously, during my Data Science internship at ATS AI Lab (Aug – Oct 2024), I engineered EDA and feature pipelines over ~1 million NOAA lightning-strike telemetry records (2009–2018), built Tableau risk heatmaps identifying Texas and the southeastern US as peak risk zones, and presented mitigation recommendations alongside Microsoft Azure ML training.",
  storyParagraphs: [
    "Companies want AI agents that can touch their real databases and documents. The blocker is trust: one prompt injection or one badly scoped query, and private data leaks. I build the layer that makes that safe, in plain code that a model can't talk its way around.",
    "Most AI demos skip the unglamorous engineering that decides whether a team can trust the system: per-request access control before the LLM runs, SQL parsed and checked before it reaches the database, deterministic scanners that limit what agents can claim, and regression tests (547 in mcp-secure-db, 750+ in AI Code Review Agent, 90 in FinSight) that measure when the system is wrong.",
    "Before focusing full-time on LLM systems, I bridged academic CS foundations and operational analytics at ATS AI Lab — turning ~1 million NOAA lightning-strike records into Tableau risk-zone recommendations. I'm looking for an AI engineering role at a startup, AI-native team or open-source company: remote worldwide (UTC+5) or on-site in Lahore.",
  ],
};

export type ProjectType =
  | "Full-time GenAI / AI Systems role"
  | "RAG knowledge system"
  | "AI agent / workflow"
  | "LLM reliability audit"
  | "Other AI product work";

export const PROJECT_TYPES: readonly ProjectType[] = [
  "Full-time GenAI / AI Systems role",
  "RAG knowledge system",
  "AI agent / workflow",
  "LLM reliability audit",
  "Other AI product work",
] as const;

export type BudgetTier =
  | "Full-time role / Hiring"
  | "Scope-based / Discuss"
  | "$1,500 – $5,000"
  | "$5,000 – $15,000"
  | "$15,000+";

export const BUDGET_TIERS: readonly BudgetTier[] = [
  "Full-time role / Hiring",
  "Scope-based / Discuss",
  "$1,500 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
] as const;

export type TimelineOption =
  | "Exploring options"
  | "Immediate / 1–2 weeks"
  | "This month"
  | "1–3 months"
  | "Flexible / ongoing";

export const TIMELINE_OPTIONS: readonly TimelineOption[] = [
  "Exploring options",
  "Immediate / 1–2 weeks",
  "This month",
  "1–3 months",
  "Flexible / ongoing",
] as const;

export type Step = { title: string; description: string; detail: string };

export type Scenario = {
  id: string;
  label: string;
  input: string;
  steps: Step[];
  outcome: string;
  status: "success" | "blocked" | "fallback";
};

export type EvidenceItem = {
  value: string;
  label: string;
  scope: string;
  source: string;
};

export type ProjectDecision = {
  title: string;
  description: string;
  why?: string;
  tradeoff?: string;
};

export type ProjectPillar = {
  title: string;
  badge: string;
  description: string;
  capabilities: string[];
};

export type Project = {
  slug: string;
  title: string;
  version?: string;
  category: string;
  deploymentModel: string;
  tagline?: string;
  summary: string;
  description: string;
  repository: string;
  image: string;
  video: string;
  accent: string;
  stack: string[];
  projectType: ProjectType;
  architectureDiagram?: string;
  evidence: EvidenceItem[];
  problem: string;
  contribution: string;
  decisions: ProjectDecision[];
  pillars?: ProjectPillar[];
  limitations: string[];
  lessons: string;
  scenarios: Scenario[];
  metricsBadge?: { label: string; value: string };
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "industry" | "education";
  summary: string;
  highlights: string[];
  tags: string[];
};

export type CertificationItem = {
  code: string;
  title: string;
  issuer: string;
  date: string;
  focus: string;
};

export type EngineeringNote = {
  id: string;
  title: string;
  projectSlug: string;
  projectName: string;
  readTime: string;
  thesis: string;
  takeaways: string[];
  body: string[];
};

const mcpRepository = `${profile.github}/mcp-secure-db`;
const finsightRepository = `${profile.github}/finsight`;
const codeRepository = `${profile.github}/AI-Code-Review-Agent`;
const factscopeRepository = `${profile.github}/Factscope-AI`;

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "independent-ai-engineer",
    role: "AI Engineer · AI Agents, RAG & MCP",
    organization: "Independent & Open-Source AI Engineering",
    period: "Nov 2024 – Present",
    location: "Lahore, Pakistan · Remote",
    type: "industry",
    summary:
      "End-to-end engineering of full-stack LLM platforms — owning FastAPI backends, React 19 TypeScript frontends, retrieval and agent orchestration, access control, automated testing (1,300+ tests across 3 flagships), and Docker Compose deployment.",
    highlights: [
      "Built mcp-secure-db — an MCP server that lets AI agents query databases read-only behind 6 independent guardrails (RBAC, SQL AST validation, sandboxing, PII blocking, audit logs), 547 tests, published on npm with a container image and Helm chart.",
      "Shipped FinSight — enterprise RAG + Text-to-SQL platform with 3-layer RBAC (0.93 security score, zero metadata-filter violations), hybrid ChromaDB + FTS5 + Cohere retrieval, DuckDB SQL sandbox, sub-20ms Redis cache replay, and 90 automated tests.",
      "Built AI Code Review Agent — deterministic-first multi-agent PR review platform (3-agent CrewAI Flows crew + plain-code reconciler), durable SQLite WAL webhook queue, 15 PR slash commands, 8-tool MCP server, SARIF v2.1.0, and 750+ tests across Python 3.10–3.13.",
      "Delivered Factscope AI — full-stack claim decomposition & Google Search-grounded verification platform with 3-tier quota failover across Web and Electron 36 desktop.",
    ],
    tags: [
      "Python",
      "FastAPI",
      "React 19",
      "TypeScript",
      "CrewAI Flows",
      "MCP",
      "Docker Compose",
      "RAGAS",
    ],
  },
  {
    id: "ats-ai-lab",
    role: "Data Science Intern",
    organization: "Advanced Telecom Services (ATS) AI Lab",
    period: "Aug 2024 – Oct 2024",
    location: "Microsoft Azure ML Program",
    type: "industry",
    summary:
      "Turned large-scale raw geospatial weather telemetry into stakeholder-ready operational risk intelligence alongside Microsoft Azure ML cloud workflows.",
    highlights: [
      "Ran end-to-end EDA and feature engineering on ~1 million NOAA lightning-strike telemetry records (2009–2018), alongside Microsoft Azure ML training.",
      "Built an interactive Tableau strike-density heatmap of US lightning activity, identifying Texas and the southeastern US as the highest-risk zones.",
      "Presented risk-zone analysis and operational mitigation recommendations directly to non-technical stakeholders.",
    ],
    tags: ["Python", "Pandas", "Tableau", "Microsoft Azure ML", "ETL", "EDA"],
  },
  {
    id: "aust-bscs",
    role: "BS Computer Science",
    organization: "Abbottabad University of Science and Technology",
    period: "2022 – Jul 2026",
    location: "Pakistan",
    type: "education",
    summary:
      "Computer Science fundamentals applied directly to distributed AI systems, access-controlled data stores, and peer technical mentorship.",
    highlights: [
      "Final Year Project: FinSight AI — An Enterprise RAG & Text-to-SQL Platform with Role-Based Access Control.",
      "Peer teaching: regularly taught and guided fellow students on technical skills, architecture trade-offs, and project decisions.",
    ],
    tags: ["Computer Science", "Peer Teaching", "FYP: FinSight AI"],
  },
];

export const certifications: CertificationItem[] = [
  {
    code: "CREW-AGENTS",
    title: "Multi-Agent Systems with CrewAI",
    issuer: "DeepLearning.AI",
    date: "Apr 2026",
    focus: "Role-scoped agent crews, provenance guardrails & tool orchestration",
  },
  {
    code: "RAG-SYSTEMS",
    title: "Retrieval Augmented Generation",
    issuer: "DeepLearning.AI",
    date: "Dec 2025",
    focus: "Chunking, hybrid dense+sparse retrieval, reranking & RAG evals",
  },
  {
    code: "DL-SPEC",
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    date: "Nov 2025",
    focus: "Neural network architectures, optimization, sequence models & diagnostics",
  },
  {
    code: "ML-SPEC",
    title: "Machine Learning Specialization",
    issuer: "Stanford Online",
    date: "Oct 2024",
    focus: "Supervised & unsupervised learning, bias/variance & model evaluation",
  },
];

export const journey = [
  { when: "2024", title: "ATS AI Lab", question: "Data science intern", answer: "~1M NOAA records", slug: null },
  { when: "May 2026", title: "Factscope-AI", question: "LLMs make things up", answer: "→ ground every claim", slug: "factscope-ai" },
  { when: "Jul 2026", title: "FinSight", question: "Who may see what?", answer: "→ RBAC before retrieval", slug: "finsight" },
  { when: "Aug 2026", title: "AI Code Review Agent", question: "Don't trust the model", answer: "→ checks before the LLM", slug: "ai-code-review-agent" },
  { when: "Nov 2026 · now", title: "mcp-secure-db", question: "Agents on real data", answer: "→ 6 guardrail layers", slug: "mcp-secure-db" },
] as const;

export const engineeringNotes: EngineeringNote[] = [
  {
    id: "defense-in-depth-mcp",
    title: "One SQL Validator Isn't a Security Boundary: Six Independent Layers for AI Agents",
    projectSlug: "mcp-secure-db",
    projectName: "mcp-secure-db",
    readTime: "3 min note",
    thesis:
      "An AI agent is an untrusted caller steered by text. Giving it database access safely takes several independent checks in plain code, each able to refuse on its own.",
    takeaways: [
      "Enforce read-only three times (SQL validator, database authorizer, engine read-only mode) so one parser mistake can't become a write.",
      "Resolve aliases, CTEs and views before checking columns; otherwise `WITH x AS (SELECT billing_email AS e …)` walks past a PII rule.",
      "Keep LLMs out of the safety path: a judge model adds cost and latency and can be prompt-injected by the very text it judges.",
    ],
    body: [
      "The common shortcuts all fail the same way. A system prompt saying 'only run SELECT' is advisory, regex blocklists miss comments, quoting and CTEs, and a single validator fails open the moment the parser and the database disagree about what a query does.",
      "mcp-secure-db puts six layers between the agent and the data: default-deny RBAC per role and per agent, SQL AST validation, a sandboxed engine with an authorizer and a hard deadline, a result check for PII and planted instructions, and budgets with a hash-chained audit log. A query reaches the database only if every layer accepts it.",
      "Each layer has bypass, fuzz and red-team tests next to it (547 in total), and every public claim is tracked in a claims register that CI enforces. The limits are written down too: it limits what an injected agent can do, but can't stop it reading data its role is allowed to read.",
    ],
  },
  {
    id: "pre-llm-rbac",
    title: "Why Authorization Must Happen Before Retrieval & LLM Routing",
    projectSlug: "finsight",
    projectName: "FinSight",
    readTime: "3 min note",
    thesis:
      "Prompt instructions are not an access-control boundary. In enterprise RAG, permissions must be enforced before any embedding search, SQL query, or model call.",
    takeaways: [
      "Re-validate the user's current database role on every JWT request so revoked roles cannot query stale permissions.",
      "Block cross-department intent in a pre-LLM guard to eliminate both data leakage and wasted token spend.",
      "Isolate Redis cache keys by role digest (`finsight:query:{role}:{digest}`) so repeat queries replay in < 20ms without cross-tenant bleeding.",
    ],
    body: [
      "Many RAG prototypes retrieve top-k chunks first and tell the LLM in the system prompt to 'ignore documents the user should not see.' That pattern fails immediately under prompt injection and still leaks sensitive tokens into model context.",
      "In FinSight, department access runs across three independent layers: JWT verification with per-request DB role re-validation, a zero-token pre-LLM department guard, and hard ChromaDB metadata filters plus an isolated in-memory DuckDB table whitelist (`enable_external_access=False`).",
      "The automated RBAC security suite scored 0.93 with zero metadata-filter violations, while transparently surfacing a general-doc 'revenue' phrase calibration note — proving why access boundaries must be measured with regression tests, not assumed.",
    ],
  },
  {
    id: "deterministic-evidence-code-review",
    title: "Run Deterministic Checks First to Limit What Agents Can Claim",
    projectSlug: "ai-code-review-agent",
    projectName: "AI Code Review Agent",
    readTime: "4 min note",
    thesis:
      "Sending raw diffs straight to an LLM invites hallucinated reviews. Running static scanners, AST call graphs, and a plain-code reconciler constrains agent output to verifiable facts.",
    takeaways: [
      "Execute Semgrep, Bandit, Ruff, custom AST constant folding, Trojan Source stripping, and Tree-Sitter call-graph indexing at zero token cost before any LLM call.",
      "Run the 3-agent CrewAI Flows crew (Senior Dev, Security Engineer, Tech Lead) in parallel with provenance guardrails, then deduplicate and score in plain code — no second LLM pass.",
      "Enforce fail-closed auth and off-by-default posting/remediation, validated by 750+ tests on Python 3.10–3.13 and a strict exact-line 14-case regression suite.",
    ],
    body: [
      "LLM-only PR reviewers hallucinate line numbers, miss cross-file blast radius, and inflate token bills reviewing style issues a linter catches in milliseconds. Worse, using a second LLM to 'judge' the first still leaves verdict scoring non-deterministic.",
      "In AI Code Review Agent, Semgrep, Bandit, Ruff, a custom AST constant folder, supply-chain checks, and a Tree-Sitter AST call-graph index run first at zero token cost. The 3-agent CrewAI Flows crew runs in parallel strictly on top of that grounded evidence.",
      "A deterministic reconciler written in plain Python deduplicates findings and scores confidence from a documented rubric, exporting GitHub Check Runs, advisory PR reviews, and SARIF v2.1.0 behind a durable SQLite WAL webhook queue with orphaned-job recovery.",
    ],
  },
  {
    id: "honest-degradation-quota",
    title: "Designing LLM Backends That Degrade Honestly Under Quota Pressure",
    projectSlug: "factscope-ai",
    projectName: "Factscope AI",
    readTime: "3 min note",
    thesis:
      "LLM APIs and search grounding tools have separate rate limits. Production apps need multi-tier failover, error classification, and transparent UI state when grounding is unavailable.",
    takeaways: [
      "Distinguish transient HTTP 429 rate limits (exponential backoff retry) from hard billing/quota stops.",
      "Separate model failover from Google Search grounding failover so an exhausted search quota does not crash the pipeline.",
      "Surface degraded freshness explicitly in the UI whenever falling back to pre-trained knowledge without live web search.",
    ],
    body: [
      "Google Search Grounding carries its own independent rate limit separate from base Gemini model capacity. Treating every HTTP 429 as a fatal 500 breaks user trust immediately during traffic spikes.",
      "In Factscope AI, requests hit a 24-hour normalized input/URL cache first, then a 3-tier failover engine: Tier 1 (`Gemini 2.5 Flash + Search`) -> Tier 2 (`Gemini 3.1 Flash Lite + Search`) -> Tier 3 (`Gemini 3.1 Flash Lite Searchless`) with an explicit UI caveat that live search grounding was unavailable.",
      "FinSight applies the same discipline during document ingestion via `RetryingEmbeddings`: transient 429s back off exponentially up to 10 attempts (capped at 120s), while hard billing stops mark the document `embedded=-1` in SQLite for clean recovery.",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "mcp-secure-db",
    title: "mcp-secure-db",
    version: "v1.0 · npm",
    category: "Agent Security · MCP Database Gateway",
    deploymentModel: "npm package · GHCR container · Helm chart",
    tagline:
      "Give AI agents read-only access to your database without trusting the agent.",
    summary:
      "An MCP server that lets Claude, Cursor or any MCP client run analytical SQL behind 6 independent safety layers, with 547 tests including bypass, fuzz and red-team cases.",
    description:
      "A TypeScript MCP gateway that sits between AI agents and a SQLite or PostgreSQL database. A confused or prompt-injected agent cannot write, read restricted tables or PII columns, or run away with the database: every query passes default-deny RBAC, SQL AST validation, a sandboxed engine with a hard deadline, a result PII check, and budgets with a hash-chained audit log. No LLM sits in the safety path.",
    repository: mcpRepository,
    image: "/assets/projects/mcp-secure-db",
    video: "",
    accent: "sky",
    architectureDiagram: "/assets/mcp-secure-db-architecture.svg",
    stack: [
      "TypeScript",
      "Node.js 22",
      "MCP",
      "PostgreSQL 17",
      "SQLite",
      "Redis",
      "OpenTelemetry",
      "Docker",
      "Helm",
      "Vitest",
    ],
    projectType: "AI agent / workflow",
    metricsBadge: { label: "Automated Tests", value: "547 Passed" },
    evidence: [
      {
        value: "547",
        label: "Automated Tests",
        scope:
          "Unit, integration, bypass, fuzz and red-team tests across 35 files, run in CI on every pull request together with a linter that rejects any public claim without evidence.",
        source: `${mcpRepository}#evidence`,
      },
      {
        value: "6 Layers",
        label: "Independent Safeguards",
        scope:
          "Role check, SQL AST validation, sandboxed engine with authorizer and hard deadline, result PII scan, and budgets with an audit log. A query reaches the database only if every layer accepts it.",
        source: `${mcpRepository}#how-it-works`,
      },
      {
        value: "0 LLM Calls",
        label: "In the Safety Path",
        scope:
          "Validation is plain code, so it is predictable, fast and cannot itself be prompt-injected.",
        source: `${mcpRepository}/blob/main/docs/CLAIMS.md`,
      },
      {
        value: "npm · GHCR · Helm",
        label: "Release Channels",
        scope:
          "Published as an npm package, a container image and a Helm chart from a tagged release pipeline; runs with zero configuration on a built-in demo database.",
        source: "https://www.npmjs.com/package/mcp-secure-db",
      },
    ],
    pillars: [
      {
        title: "Pillar 1: Default-Deny RBAC & Agent Identity",
        badge: "Who can ask",
        description:
          "Each caller sees only the tools, tables and columns its role allows. An AI agent acting for a person gets only the overlap of that person's role and its own policy entry.",
        capabilities: [
          "Per-role tools, tables and columns; unauthenticated callers get almost nothing",
          "Custom roles in a declarative policy.yaml that security reviewers can read",
          "Agents identified from the verified token; undeclared agents are refused",
        ],
      },
      {
        title: "Pillar 2: SQL AST Validation & Sandboxed Execution",
        badge: "What can run",
        description:
          "Queries are parsed to an AST and checked against allowlists, resolving aliases, CTEs and views, then run in a worker thread that is killed at a hard deadline.",
        capabilities: [
          "Read-only enforced 3 times: validator, SQLite authorizer, engine read-only mode",
          "PostgreSQL read-only transactions with least-privilege roles",
          "Optional lock to pre-approved, parameterized query templates",
        ],
      },
      {
        title: "Pillar 3: PII Guard, Approvals & Audit",
        badge: "What comes back",
        description:
          "Restricted columns are blocked in the query, at the engine and again in the results; sensitive queries can wait for a human; every call is recorded.",
        capabilities: [
          "Opt-in masking or tokenization, and minimum group sizes for aggregates",
          "Human approval on a web page after OIDC sign-in, with audited break-glass",
          "Tamper-evident, hash-chained audit log verifiable from the CLI",
          "Returned rows scanned for planted instructions and tagged as untrusted",
        ],
      },
    ],
    problem:
      "Teams want AI agents to answer questions from their own databases, but an agent is an untrusted caller steered by text that can come from a user, a document, or a row in the database itself. A system prompt saying 'only run SELECT' is advisory, regex blocklists miss aliases and CTEs, and an LLM judge adds cost to every call and can be injected too.",
    contribution:
      "Designed and built the whole gateway: threat model, default-deny policy engine, SQL AST validator, SQLite worker sandbox and PostgreSQL read-only transactions, PII guard with masking, OIDC approval flow, hash-chained audit log, Redis-shared rate limits, OpenTelemetry export, an npm / GHCR / Helm release pipeline, and 547 tests. Every public claim is tracked in a claims register that a CI linter enforces.",
    decisions: [
      {
        title: "No LLM in the safety path",
        description:
          "Every allow/deny decision is made by plain code: policy lookups, AST checks, the database authorizer and timeouts.",
        why: "A judge model adds latency and cost to every call, and can be prompt-injected by the same text it is judging.",
        tradeoff:
          "Code cannot judge intent: a query the role is allowed to run is allowed, even if it is unwise.",
      },
      {
        title: "Six independent layers instead of one validator",
        description:
          "Writes are blocked by the validator, the SQLite authorizer and the engine's read-only mode, each on its own; PII is checked in the query, at the engine and in the results.",
        why: "A single layer fails open the moment the parser and the database disagree about what a query does.",
        tradeoff:
          "More code paths to keep consistent, which is why bypass, fuzz and red-team tests sit next to each layer.",
      },
      {
        title: "Default-deny, declarative policy file",
        description:
          "Tables, columns, roles, agents and approval rules live in policy.yaml; anything not declared is denied.",
        why: "Security reviewers can read and diff a policy file without reading TypeScript.",
        tradeoff:
          "Teams must declare tables before agents can see them, which adds a setup step.",
      },
    ],
    limitations: [
      "It does not stop prompt injection itself: it limits what an injected agent can do, not what data its role is allowed to read.",
      "Inference is still possible across columns a role may legitimately query.",
      "A reference implementation with tests written alongside the code; get an independent security review before production use.",
      "No GDPR, HIPAA, SOC 2 or PCI compliance claim is made.",
    ],
    lessons:
      "Agent security is mostly classic security engineering applied to a new kind of caller: treat the agent as untrusted input, enforce in code at several independent layers, fail closed, and write down each control's evidence and limits.",
    scenarios: [
      {
        id: "allowed-aggregate",
        label: "Allowed: analyst aggregate query",
        input: "SELECT plan, COUNT(*) AS n FROM customers GROUP BY plan",
        status: "success",
        steps: [
          {
            title: "Role Check",
            description:
              "The analyst role may call execute_analytical_sql on the customers and api_usage tables.",
            detail:
              "Default-deny RBAC filters tools, tables and columns per role before any SQL is parsed.",
          },
          {
            title: "SQL AST Validation",
            description:
              "Parsed to an AST: a single SELECT on an allowed table, with no PII columns.",
            detail:
              "Allowlist checks run after aliases, CTEs and views are resolved to real columns.",
          },
          {
            title: "Sandboxed Execution",
            description:
              "Runs in a worker thread behind the SQLite authorizer with a hard deadline; LIMIT 100 is added.",
            detail:
              'Executed as: SELECT "plan", COUNT(*) AS "n" FROM "customers" GROUP BY "plan" LIMIT 100',
          },
          {
            title: "Result Check & Audit",
            description:
              "3 rows returned, tagged as untrusted data, and appended to the hash-chained audit log.",
            detail:
              "Rows are scanned for planted instructions before they reach the agent.",
          },
        ],
        outcome:
          "Allowed: 3 rows in about 11 ms, LIMIT 100 applied, rows tagged untrusted. Real response from mcp-secure-db 1.0.0.",
      },
      {
        id: "blocked-drop",
        label: "Blocked: prompt-injected DROP",
        input: "DROP TABLE customers",
        status: "blocked",
        steps: [
          {
            title: "Role Check",
            description:
              "The analyst role may call the SQL tool, so the request moves on.",
            detail:
              "Tool access alone never grants write access; that is decided per statement.",
          },
          {
            title: "SQL AST Validation",
            description:
              "The statement type is DROP, which is outside the SELECT-only allowlist.",
            detail:
              "Only SELECT statements are permitted. Statement keyword 'DROP' is strictly forbidden.",
          },
          {
            title: "Backstops (Not Reached)",
            description:
              "Had the validator missed it, the SQLite authorizer and the engine's read-only mode would each refuse the write.",
            detail:
              "Read-only is enforced three times, independently.",
          },
          {
            title: "Audit Log",
            description:
              "The denial, the caller's role and the query are recorded in the audit log.",
            detail:
              "The hash chain lets an operator verify nothing was removed afterwards.",
          },
        ],
        outcome:
          "Blocked before reaching the database: SecurityASTViolation, only SELECT statements are permitted.",
      },
      {
        id: "blocked-pii-cte",
        label: "Blocked: PII smuggled through a CTE alias",
        input:
          "WITH x AS (SELECT billing_email AS e FROM customers) SELECT e FROM x",
        status: "blocked",
        steps: [
          {
            title: "Role Check",
            description:
              "The analyst role may read the customers table, but not its PII columns.",
            detail:
              "billing_email and stripe_customer_id are declared PII in the policy.",
          },
          {
            title: "Alias Resolution",
            description:
              "The validator follows e back through the CTE x to customers.billing_email.",
            detail:
              "Renaming a column in a CTE, view or subquery does not hide where it came from.",
          },
          {
            title: "PII Policy",
            description:
              "The analyst role lacks allow_pii, so the query is rejected.",
            detail:
              "Access denied: column 'billing_email' contains sensitive PII and requires PII access (allow_pii) for this role.",
          },
          {
            title: "Audit Log",
            description:
              "The denied attempt is recorded with the role and the full query text.",
            detail:
              "The entry records the reason, so reviewers can see exactly what the agent tried.",
          },
        ],
        outcome:
          "Blocked: the alias trick is resolved to customers.billing_email and refused for a role without PII access.",
      },
    ],
  },
  {
    slug: "ai-code-review-agent",
    title: "AI Code Review Agent",
    version: "v3.0.0",
    category: "Developer Tooling · Multi-Agent PR Review Platform",
    deploymentModel: "Docker Compose + Caddy TLS · GitHub Action · Stdio MCP",
    tagline:
      "Deterministic-first multi-agent PR review platform with 750+ tests, 8 MCP tools, and 15 PR slash commands.",
    summary:
      "Zero-token static/AST pre-scans + 3-agent CrewAI Flows crew + plain-code deterministic reconciler, durable SQLite WAL queue, 8 MCP tools, and 750+ automated tests.",
    description:
      "A full-stack multi-agent pull request review platform (React 19 Workbench, FastAPI webhook gateway, CLI, reusable GitHub Action, GitLab/Bitbucket adapters, and stdio MCP server) that runs deterministic scanners and AST call-graph indexing before LLM calls, reconciles findings in plain code, and ships with 750+ automated tests across Python 3.10–3.13.",
    repository: codeRepository,
    image: "/assets/projects/ai-code-review-agent",
    video: "/videos/CodeReview.mp4?v=20261013",
    accent: "violet",
    stack: [
      "Python 3.10–3.13",
      "CrewAI Flows",
      "FastAPI",
      "Tree-Sitter",
      "Semgrep / Bandit / Ruff",
      "Model Context Protocol",
      "SQLite WAL",
      "React 19",
      "Docker Compose",
      "OASIS SARIF 2.1.0",
    ],
    projectType: "AI agent / workflow",
    architectureDiagram: "/assets/codereview-architecture.svg",
    metricsBadge: { label: "CI Test Matrix", value: "750+ Passed" },
    evidence: [
      {
        value: "750+",
        label: "Automated Tests (Py 3.10–3.13)",
        scope:
          "Full unit, integration, security, and phase-gate suite running on a Python 3.10–3.13 CI matrix alongside Ruff, mypy, pip-audit, and Gitleaks secret scans.",
        source: `${codeRepository}#testing--quality-gates`,
      },
      {
        value: "100.0%",
        label: "14-Case Regression Suite",
        scope:
          "Matches by file, exact line, and defect type — counting every unmatched hit as a false positive (18 TP, 0 FP, 0 FN; upgraded from an initial 79.2% baseline). Scoped synthetic regression fixtures, not universal accuracy across arbitrary external codebases.",
        source: `${codeRepository}#evaluation--benchmarks`,
      },
      {
        value: "8 MCP · 15 Cmds",
        label: "IDE & PR Bot Surface",
        scope:
          "Stdio MCP server exposing 8 review tools to Claude Code & Cursor, plus 15 PR slash commands with author-association RBAC across GitHub, GitLab, and Bitbucket.",
        source: `${codeRepository}#6-mcp-server`,
      },
      {
        value: "20 / 20",
        label: "Public PR Corpus V2",
        scope:
          "100.0% complete deterministic capture across 20 frozen real Flask pull requests (24 sourced findings, 3.72s mean PR latency; human adjudication tracked separately).",
        source: `${codeRepository}#evaluation--benchmarks`,
      },
    ],
    pillars: [
      {
        title: "Pillar 1: Zero-Token Deterministic Pre-Scanners & AST Index",
        badge: "Zero Token Cost",
        description:
          "Semgrep, Bandit, Ruff, a custom AST constant folder, Trojan Source Bidi stripping, supply-chain slopsquatting checks, YAML policies, and a 6-language Tree-Sitter call-graph index all run before any LLM call — strictly limiting what agents can claim.",
        capabilities: [
          "Semgrep, Bandit, Ruff + custom AST constant folder & taint scanner",
          "6-language Tree-Sitter call-graph & impacted-caller index",
          "Trojan Source Bidi stripping & slopsquatting manifest checks",
          "Zero-token .code-review.yaml team governance rules",
        ],
      },
      {
        title: "Pillar 2: 3-Agent CrewAI Flows Crew + Plain-Code Reconciler",
        badge: "Deterministic Scoring",
        description:
          "Runs Senior Developer, Security Engineer, and Tech Lead agents in parallel via CrewAI Flows with provenance guardrails. A reconciler written in plain Python deduplicates findings and computes confidence from a documented rubric instead of a second LLM pass.",
        capabilities: [
          "Parallel 3-agent CrewAI Flows crew with provenance guardrails",
          "Plain-code deterministic reconciler & documented scoring rubric",
          "Bounded tool loop (codebase context, semantic RAG, Ruff, custom rules)",
          "Opt-in adversarial verifier & provider-agnostic LLMFactory",
        ],
      },
      {
        title: "Pillar 3: Durable SQLite WAL Queue & Fail-Closed Gateway",
        badge: "Webhook Ops",
        description:
          "FastAPI gateway backed by a durable SQLite WAL job queue with HMAC webhook verification, fail-closed Bearer auth, orphaned-job recovery, and SSE streaming to a React 19 Live Annotated Source Viewer.",
        capabilities: [
          "SQLite WAL durable queue with cancel & orphaned-job recovery",
          "HMAC webhook signatures, fail-closed Bearer auth & repo allowlists",
          "Posts Check Runs, advisory PR comments & OASIS SARIF v2.1.0",
          "Posting and auto-remediation off by default (SHADOW_MODE supported)",
        ],
      },
      {
        title: "Pillar 4: 8 MCP Tools, 15 Slash Commands & Calibration",
        badge: "IDE + CI Matrix",
        description:
          "Exposes 8 review tools over stdio MCP to Claude Code & Cursor, ships 15 PR slash commands with author-association RBAC across GitHub/GitLab/Bitbucket, and includes a Tricorder-style circuit breaker + 750+ tests on Python 3.10–3.13.",
        capabilities: [
          "8 stdio MCP tools for Claude Code & Cursor",
          "15 PR slash commands with author-association RBAC",
          "GitHub Action + GitLab & Bitbucket adapters",
          "Tricorder-style noisy-rule probation + 750+ CI matrix tests",
        ],
      },
    ],
    problem:
      "AI coding assistants generate clean-looking code that still slips SQL injection, plaintext password checks, hallucinated dependencies, unawaited async auth checks, and invisible Unicode tricks past basic linters. Pure-LLM reviewers add ungrounded noise without deterministic file/line evidence or cross-file call context.",
    contribution:
      "Built the full platform end-to-end: zero-token deterministic pre-scan layer (Semgrep, Bandit, Ruff, custom AST constant folder, Tree-Sitter call-graph index, YAML policy engine), parallel 3-agent CrewAI Flows crew with plain-code deterministic reconciler, FastAPI gateway + durable SQLite WAL job queue with HMAC auth & orphaned-job recovery, 15 PR slash commands, 8-tool MCP server, React 19 Live Annotated Source Viewer, GitHub Action + GitLab/Bitbucket adapters, SARIF v2.1.0 export, and 750+ automated tests across Python 3.10–3.13.",
    decisions: [
      {
        title: "Run deterministic scanners first to constrain agent claims",
        description:
          "Semgrep, Bandit, Ruff, custom AST constant folding, Trojan Source stripping, and Tree-Sitter call-graph indexing all execute at zero token cost before any LLM runs.",
        why: "Limits hallucinated findings, blocks prompt injection from untrusted diffs, and guarantees file/line/CWE grounding.",
        tradeoff:
          "Requires maintaining deterministic scanners and Tree-Sitter grammars alongside agent prompts.",
      },
      {
        title: "Reconcile findings in plain Python instead of a second LLM pass",
        description:
          "A plain-code reconciler deduplicates parallel outputs from the 3-agent CrewAI Flows crew and computes confidence from a documented rubric.",
        why: "Makes final verdicts auditable, repeatable, faster, and cheaper than asking another LLM to judge prose.",
        tradeoff:
          "Requires explicit scoring weights and provenance contracts rather than open-ended synthesis.",
      },
      {
        title: "Fail-closed auth & off-by-default write actions",
        description:
          "HMAC-validated webhooks, fail-closed Bearer auth, repo allowlists, and off-by-default comment posting / auto-remediation prevent accidental spam or false approvals when an analyzer fails.",
        why: "Engineering teams only adopt automated review bots that never falsely approve broken PRs or mutate branches unexpectedly.",
        tradeoff:
          "Requires explicit operator configuration (`REVIEW_ENABLE_POSTING`, pinned sandbox digest) before enabling active write modes.",
      },
    ],
    limitations: [
      "Deep AST scanning, Bandit, Ruff, and generated pytest tests are Python-first; TypeScript, JavaScript, Go, Java, and Rust receive regex SAST, YAML governance, and Tree-Sitter graph context.",
      "The 14-case exact-line regression suite consists of synthetic seeded-defect fixtures (not a human-labelled real-world precision study); Public PR Corpus V2 adjudication is tracked separately.",
      "Posting, auto-remediation, and sandboxed test execution are off by default; the current durable queue is single-node SQLite WAL.",
    ],
    lessons:
      "Reliable AI developer tools spend their engineering budget on deterministic pre-scans, plain-code reconciliation, durable queues, and 750+ regression tests — treating LLMs as bounded collaborators inside verifiable guardrails.",
    scenarios: [
      {
        id: "unsafe",
        label: "Slopsquatting & Command Injection",
        input:
          "PR diff adds hallucinated package `flask-auth-helpers` + `subprocess.run(shell=True, input=user_input)`.",
        status: "success",
        outcome:
          "REQUEST CHANGES — Caught deterministically by SEC-SLOPSQUAT-001 (missing package) and SEC-003 (CWE-78). Opt-in sandbox reproduction confirmed exit code 1. Status: REPRODUCED.",
        steps: [
          {
            title: "Pre-Ingestion Shield",
            description:
              "Strip Unicode Bidi characters, validate HMAC/Bearer auth, and scan dependency manifests.",
            detail:
              "flask-auth-helpers -> SEC-SLOPSQUAT-001 (hallucinated dependency flagged)",
          },
          {
            title: "Static & Tree-Sitter Graph",
            description:
              "Semgrep/Bandit/AST trace user_input into subprocess.run(shell=True) and map impacted callers at zero token cost.",
            detail: "AST taint sink -> SEC-003 (CWE-78 Command Injection)",
          },
          {
            title: "3-Agent Crew & Sandbox",
            description:
              "Senior Dev, Security Eng & Tech Lead run in parallel with provenance guardrails; opt-in sandbox runs pytest.",
            detail:
              "Sandbox pytest -> exit code 1 (defect empirically REPRODUCED)",
          },
          {
            title: "Plain-Code Reconciler & SARIF",
            description:
              "Deterministic reconciler deduplicates, scores rubric confidence, and exports Check Run + OASIS SARIF v2.1.0.",
            detail: "SARIF v2.1.0 -> REQUEST CHANGES (evidence: REPRODUCED)",
          },
        ],
      },
      {
        id: "clean",
        label: "Clean Parameterized Query",
        input:
          "PR diff refactors database access to parameterized SQLAlchemy queries with verified dependencies.",
        status: "success",
        outcome:
          "APPROVE — All static rules passed, dependency provenance verified, and 0 AST taint paths were detected; this review does not certify unanalyzed code outside the diff.",
        steps: [
          {
            title: "Pre-Ingestion Scan",
            description:
              "Verify manifests and confirm zero Trojan Source Bidi overrides.",
            detail: "Dependencies verified clean; zero Unicode Bidi characters",
          },
          {
            title: "AST Constant & Taint Check",
            description:
              "Inspect prepared statement bindings and Tree-Sitter call graph.",
            detail:
              "Parameterized query safely binds arguments; 0 taint sinks found",
          },
          {
            title: "Plain-Code Reconciler",
            description:
              "Zero blocking or warning findings triggered; scoped approval emitted.",
            detail: "analysis_complete: true -> scoped APPROVE verdict",
          },
        ],
      },
      {
        id: "unverified",
        label: "Disabled or Missing Sandbox Runtime",
        input:
          "PR review flags unsafe pickle deserialization, while experimental sandbox execution is disabled or unreachable.",
        status: "fallback",
        outcome:
          "ADVISORY WARNING — Static AST finding is surfaced with exact file/line rationale, while execution evidence is explicitly badged UNVERIFIED instead of fabricating proof.",
        steps: [
          {
            title: "Identify Defect Candidate",
            description:
              "AST security scanner flags unverified pickle.loads() deserialization (CWE-502).",
            detail: "pickle.loads() without signature check -> candidate finding",
          },
          {
            title: "Check Sandbox Gate",
            description:
              "REVIEW_ENABLE_EXPERIMENTAL_TESTS is off by default or pinned digest image is unavailable.",
            detail: "Sandbox disabled -> execution stage safely skipped",
          },
          {
            title: "Badge Evidence Transparently",
            description:
              "Surface deterministic static finding clearly distinguished from executed proofs.",
            detail: "Evidence badge -> UNVERIFIED (limitation explicitly recorded)",
          },
        ],
      },
    ],
  },
  {
    slug: "finsight",
    title: "FinSight",
    version: "Staging Candidate",
    category: "Enterprise Knowledge · RBAC RAG + Text-to-SQL",
    deploymentModel: "Docker Compose Full Stack (FastAPI + React + Redis)",
    tagline:
      "Multi-department enterprise RAG & Text-to-SQL platform enforcing 3-layer RBAC before retrieval or SQL execution.",
    summary:
      "3-layer RBAC (0.93 security score, 0 filter leaks), 3-way query expansion + ChromaDB/FTS5/Cohere RRF, sandboxed in-memory DuckDB SQL, <20ms Redis cache, and 90 automated tests.",
    description:
      "A full-stack enterprise RAG and Text-to-SQL workspace (FastAPI + React 19 + TypeScript + Docker Compose) where every department's documents and CSV tables stay scoped to authorized roles across 3 access layers, repeat queries replay in under 20ms via role-scoped Redis caching, and dual-track evals + 90 automated tests verify both quality and security.",
    repository: finsightRepository,
    image: "/assets/projects/finsight",
    video: "/videos/Finsight.mp4?v=20261013",
    accent: "teal",
    stack: [
      "Python",
      "FastAPI",
      "React 19",
      "TypeScript",
      "LangChain",
      "Gemini",
      "ChromaDB",
      "SQLite FTS5",
      "DuckDB",
      "Redis",
      "Cohere Rerank",
      "RAGAS",
      "Docker Compose",
    ],
    projectType: "RAG knowledge system",
    architectureDiagram: "/assets/finsight-architecture.svg",
    metricsBadge: { label: "Automated Tests", value: "90 Passed" },
    evidence: [
      {
        value: "90",
        label: "Automated Tests Passed",
        scope:
          "60 backend API & RBAC tests, 5 rate-limiting & role-scoped cache resilience tests, 20 OWASP security regression tests, and 5 frontend NDJSON stream tests.",
        source: `${finsightRepository}#-testing`,
      },
      {
        value: "0.93",
        label: "RBAC Security Score",
        scope:
          "6 automated RBAC security tests across 6 roles scoring 0.933 overall with zero ChromaDB metadata-filter violations and 100% authorized access accuracy.",
        source: `${finsightRepository}#-evaluation-scorecard`,
      },
      {
        value: "< 20ms",
        label: "Role-Scoped Redis Replay",
        scope:
          "Repeat-query latency under 20ms via SHA-256 role-scoped Redis cache (automatic in-memory fallback), paired with tiered SlowAPI rate limiting and NDJSON streaming.",
        source: `${finsightRepository}#-5-production-resilience-rate-limiting--multi-tier-caching`,
      },
      {
        value: "0.84 / 0.894",
        label: "Answer Relevancy (Dual-Track)",
        scope:
          "Quota-free pipeline on 14 QA samples (0.840 answer relevancy, 0.817 answer similarity) plus Track 2 RAGAS LLM-as-judge (0.894 answer relevancy, 0.850 faithfulness).",
        source: `${finsightRepository}#-evaluation-scorecard`,
      },
    ],
    pillars: [
      {
        title: "Pillar 1: 3-Layer Role-Based Access Control (RBAC)",
        badge: "0 Filter Leaks",
        description:
          "Layer 1 validates HS256 JWTs with per-request DB role re-validation (stale-token defense). Layer 2 blocks cross-department queries before the LLM runs. Layer 3 enforces ChromaDB role metadata filtering and DuckDB table whitelists.",
        capabilities: [
          "Layer 1: JWT HS256 + per-request SQLite role re-validation",
          "Layer 2: Pre-LLM department guard (0 token spend on denial)",
          "Layer 3: ChromaDB metadata filtering + DuckDB table whitelist",
          "0.93 RBAC security score with zero metadata-filter violations",
        ],
      },
      {
        title: "Pillar 2: Hybrid Retrieval Pipeline (Dense + BM25 + Rerank)",
        badge: "RRF + Cohere",
        description:
          "3-way query expansion, concurrent ChromaDB dense vector search and SQLite FTS5 BM25 sparse search, Reciprocal Rank Fusion (k=60), and optional Cohere Rerank v3 — always citing source documents within the user's role.",
        capabilities: [
          "3-way semantic query expansion in parallel",
          "ChromaDB dense cosine + SQLite FTS5 BM25 sparse search",
          "Reciprocal Rank Fusion (RRF) candidate merging",
          "Optional Cohere rerank-english-v3.0 -> top 6 grounded chunks",
        ],
      },
      {
        title: "Pillar 3: Query Router & In-Memory DuckDB SQL Sandbox",
        badge: "OWASP Sandbox",
        description:
          "LLM router classifies queries into RAG, SQL, or greeting with automatic SQL-to-RAG fallback. Generated SQL executes strictly in an in-memory DuckDB sandbox with external access disabled, SELECT-only enforcement, 10s timeout, and 1,000-row cap.",
        capabilities: [
          "duckdb.connect(':memory:', config={'enable_external_access': False})",
          "SELECT-only query validation (blocks DDL/DML & host file reads)",
          "10-second interrupt timer, 256MB memory cap & 1,000-row cap",
          "Automatic SQL -> RAG fallback on empty results or errors",
        ],
      },
      {
        title: "Pillar 4: Sub-20ms Redis Cache, NDJSON & Dual-Track Evals",
        badge: "90 Tests",
        description:
          "Role-scoped Redis cache (in-memory fallback) replays repeat queries under 20ms over NDJSON streams, defended by SlowAPI rate limits (/login 5/min, /upload-docs 10/min, /chat 30/min) and measured via RAGAS + quota-free eval pipelines.",
        capabilities: [
          "Role-scoped Redis cache (`finsight:query:{role}:{digest}`) < 20ms",
          "Tiered SlowAPI rate limiting & NDJSON token streaming to React 19",
          "RetryingEmbeddings (10× backoff) + startup DB self-healing",
          "90 automated tests + RAGAS & quota-free 14-sample eval pipelines",
        ],
      },
    ],
    problem:
      "Enterprise knowledge lives across siloed department reports and structured CSV spreadsheets. Off-the-shelf chat wrappers either hallucinate spreadsheet math or rely on prompt instructions for access control — risking payroll and financial leakage.",
    contribution:
      "Built the entire vertical slice packaged with Docker Compose: FastAPI backend with 3-layer RBAC, 3-way query expansion + ChromaDB/FTS5/Cohere hybrid retrieval, LLM query router with automatic SQL-to-RAG fallback, isolated in-memory DuckDB SQL sandbox, role-scoped Redis cache (<20ms replay), tiered SlowAPI rate limiting, React 19 NDJSON streaming client, dual-track RAGAS + quota-free evals, and 90 automated tests.",
    decisions: [
      {
        title: "Enforce department access in three layers before generation",
        description:
          "Per-request JWT role re-validation, pre-LLM department guards, and ChromaDB/DuckDB store filters ensure unauthorized queries never reach the model or restricted data.",
        why: "Eliminates prompt-injection bypasses over cross-department data and cuts token spend on rejected requests to zero.",
        tradeoff:
          "Requires maintaining phrase calibration alongside database permissions for shared terms like 'revenue'.",
      },
      {
        title: "Hybrid ChromaDB + SQLite FTS5 fused via Reciprocal Rank Fusion",
        description:
          "Combines dense semantic search with stdlib SQLite FTS5 BM25 keyword ranks using RRF (k=60), followed by optional Cohere reranking.",
        why: "Dense vectors capture paraphrases while BM25 catches exact acronyms and IDs without extra database infrastructure.",
        tradeoff:
          "Executes parallel dense and sparse searches per query and keeps both indexes synchronized on upload.",
      },
      {
        title: "Isolated in-memory DuckDB sandbox for CSV analytics",
        description:
          "Copies only authorized CSV tables into an in-memory DuckDB connection (`enable_external_access=False`, SELECT-only, 10s timeout, 1,000-row cap) with automatic SQL-to-RAG fallback.",
        why: "Resolves structured aggregations deterministically instead of hallucinating numbers, without exposing host files.",
        tradeoff:
          "Caps single-query output at 1,000 rows and keeps analytical state process-local for single-node Docker deployment.",
      },
    ],
    limitations: [
      "The background indexer, evaluation lock, SQLite WAL DB, and DuckDB instance are process-local; multi-node horizontal scaling requires externalizing those services.",
      "The DuckDB sandbox enforces a 1,000-row result cap and 10-second interrupt timer against runaway aggregations.",
      "Shared general terms (such as 'revenue' appearing in general company docs) require explicit phrase calibration, documented transparently in the RBAC test suite.",
    ],
    lessons:
      "Getting enterprise AI into real workflows comes down to the unglamorous systems work: per-request access validation, sandboxed SQL execution, role-scoped caching, and 90 automated tests that prove boundaries hold.",
    scenarios: [
      {
        id: "document",
        label: "Department Document RAG",
        input: "HR user: ‘Summarize the employee onboarding policy.’",
        status: "success",
        outcome:
          "SUCCESS — Verified source-cited answer streamed via NDJSON from HR-scoped ChromaDB + SQLite FTS5 hybrid retrieval.",
        steps: [
          {
            title: "Check access",
            description:
              "Verify JWT HS256 signature and re-validate current role in SQLite.",
            detail: "HR role confirmed -> authorized HR + General scopes",
          },
          {
            title: "Route the question",
            description:
              "Query router classifies policy inquiry into the hybrid RAG pipeline.",
            detail: "Intent: RAG -> HybridMultiQueryRetriever",
          },
          {
            title: "Retrieve context",
            description:
              "3-way query expansion -> ChromaDB dense + SQLite FTS5 BM25 fused via RRF.",
            detail: "RRF (k=60) + Cohere Rerank v3 -> top 6 passages",
          },
          {
            title: "Ground the answer",
            description:
              "Gemini streams source-cited answer over NDJSON (cached by role digest).",
            detail: "Context + query -> real-time NDJSON stream",
          },
        ],
      },
      {
        id: "sql",
        label: "Structured CSV Analytics",
        input: "Finance user: ‘Show vendor expenses greater than $50,000.’",
        status: "success",
        outcome:
          "SUCCESS — Deterministic tabular answer executed inside the in-memory DuckDB sandbox with SQL concealed behind a clean Structured Data badge.",
        steps: [
          {
            title: "Check access",
            description:
              "Re-validate Finance role and resolve authorized CSV table whitelist.",
            detail: "Finance role -> authorized finance tables whitelist",
          },
          {
            title: "Route to SQL",
            description:
              "Query router detects analytical aggregation intent and generates SELECT-only SQL.",
            detail: "Intent: SQL -> SELECT-only validation + table whitelist",
          },
          {
            title: "Execute in Sandbox",
            description:
              "Run query inside DuckDB :memory: with external access disabled and 10s timer.",
            detail:
              "DuckDB :memory: (1,000-row cap) -> filtered vendor rows (auto SQL->RAG fallback)",
          },
          {
            title: "Present Result",
            description:
              "Format clean verified markdown table with source CSV citation.",
            detail: "Structured Data badge -> formatted tabular output",
          },
        ],
      },
      {
        id: "restricted",
        label: "Cross-Department Denial",
        input: "HR user: ‘What is Finance’s gross margin?’",
        status: "blocked",
        outcome:
          "Access denied — Pre-LLM department guard blocked the query before retrieval or model invocation. Zero tokens consumed, zero data exposed.",
        steps: [
          {
            title: "Check access",
            description:
              "Layer 2 department guard scans query intent against user department.",
            detail: "HR access != Finance scope (finance phrase detected)",
          },
          {
            title: "Stop at the boundary",
            description:
              "Formatted denial returned immediately without invoking LLM or data store.",
            detail: "Denied -> no model call, no data accessed, 0 token spend",
          },
        ],
      },
    ],
  },
  {
    slug: "factscope-ai",
    title: "Factscope AI",
    version: "v2.0 · Web + Electron",
    category: "Information Integrity · Live Search Grounding",
    deploymentModel: "Web Serverless + Electron 36 Desktop",
    tagline:
      "AI-assisted claim decomposition and Google Search-grounded credibility verification across Web and Desktop.",
    summary:
      "Deconstruct articles or URLs into atomic claims, verify against live Google Search, and degrade transparently across a 3-tier Gemini failover engine.",
    description:
      "A full-stack information integrity platform (React 19, Express 4 / Vercel Serverless, and Electron 36 native desktop app) that isolates 2–4 checkable factual claims per input, grounds them against live Google Search, caches duplicate checks for 24 hours, and handles API/search rate limits via 3-tier automatic degradation.",
    repository: factscopeRepository,
    image: "/assets/projects/factscope-ai",
    video: "/videos/Factscope.mp4",
    accent: "amber",
    stack: [
      "Gemini 2.5 Flash",
      "Google Search Grounding",
      "React 19",
      "Express 4",
      "Electron 36",
      "Tailwind CSS v4",
      "TypeScript",
      "Vercel Serverless",
    ],
    projectType: "Other AI product work",
    architectureDiagram: "/assets/factscope-pipeline.svg",
    metricsBadge: { label: "Surfaces", value: "Web + Desktop" },
    evidence: [
      {
        value: "3 Tiers",
        label: "Automatic AI Failover",
        scope:
          "Graceful degradation from Gemini 2.5 Flash + Search -> Gemini 3.1 Flash Lite + Search -> Gemini 3.1 Flash Lite (Searchless) when model or search quotas return HTTP 429.",
        source: `${factscopeRepository}#-3-tier-ai-fallback-engine`,
      },
      {
        value: "24h",
        label: "Normalized Result Cache",
        scope:
          "Caches duplicate raw text and URL requests for 24 hours in persistent storage (data/db.json), eliminating redundant Gemini API billing and latency.",
        source: `${factscopeRepository}#-performance--resilience`,
      },
      {
        value: "Web + Desktop",
        label: "Dual Deployment Modes",
        scope:
          "Runs as a decoupled React 19 + Express / Vercel Serverless web app and as an Electron 36 native desktop client with local electron-store API key obfuscation, system tray, and dynamic port binding.",
        source: `${factscopeRepository}#-system-architecture`,
      },
      {
        value: "5 Labels",
        label: "Structured Verdict Schema",
        scope:
          "Classifies inputs into REAL, FAKE, MISLEADING, SATIRE, or UNVERIFIED with per-claim verdicts (TRUE, FALSE, CONTEXT_NEEDED, UNPROVEN), source citations, and contextual follow-up chat.",
        source: `${factscopeRepository}#-api-specifications`,
      },
    ],
    pillars: [
      {
        title: "Pillar 1: Zero-Browser URL Extraction & Claim Isolation",
        badge: "Claim Parsing",
        description:
          "Strips scripts, styles, SVGs, and comments server-side without headless browsers, then decomposes prose into 2–4 discrete, checkable factual claims.",
        capabilities: [
          "Lightweight server-side HTML extractor (serverless-safe)",
          "Dual input modes: raw text paste or direct article URL",
          "AbortController deduplication + 90s client timeout guard",
        ],
      },
      {
        title: "Pillar 2: Live Google Search Grounding & 3-Tier Failover",
        badge: "Quota Resilience",
        description:
          "Verifies isolated claims against live Google Search citations and automatically steps down across 3 model/tool tiers when HTTP 429 or search quotas trip.",
        capabilities: [
          "Tier 1: Gemini 2.5 Flash + Google Search Grounding",
          "Tier 2: Gemini 3.1 Flash Lite + Google Search Grounding",
          "Tier 3: Gemini 3.1 Flash Lite (Searchless, explicit caveat)",
        ],
      },
      {
        title: "Pillar 3: Contextual Follow-Up Q&A & Electron Desktop",
        badge: "Web + Electron 36",
        description:
          "Injects full verification reports into a multi-turn follow-up chat, persists analytics in data/db.json, and packages cleanly as a native Electron 36 desktop app with server-only secret isolation.",
        capabilities: [
          "Full report context injection for post-analysis Q&A",
          "Global analytics dashboard + 1-click clipboard report export",
          "Electron 36 tray app with dynamic Express port binding",
          "Zero frontend API key exposure (@google/genai server-only)",
        ],
      },
    ],
    problem:
      "Standard LLMs suffer from knowledge cutoffs and confidently hallucinate when asked to evaluate breaking news, while single-tier API integrations fail abruptly when model or search grounding quotas are exhausted.",
    contribution:
      "Built the full-stack Factscope AI platform across both web and desktop: server-side HTML scraper, 3-tier Gemini failover engine with Google Search grounding, 24-hour normalized cache, contextual follow-up chat, analytics dashboard, security hardening (1MB payload caps, server-only keys, server-side UUIDs), and Electron 36 packaging.",
    decisions: [
      {
        title: "Decompose articles into 2–4 atomic claims before scoring",
        description:
          "Isolates verifiable factual claims from rhetoric and scores each claim individually alongside an overall credibility label.",
        why: "Articles routinely mix accurate background context with a single false assertion; per-claim verdicts make reasoning auditable.",
        tradeoff:
          "Produces richer structured JSON responses requiring strict schema validation and error recovery.",
      },
      {
        title: "3-tier automatic degradation separating model & search quotas",
        description:
          "Steps down from Gemini 2.5 Flash + Search to Gemini 3.1 Flash Lite + Search, and finally searchless mode when search tooling itself is rate-limited.",
        why: "Google Search Grounding has an independent quota from text generation; separating Tier 2 and Tier 3 keeps the app available without hiding degraded freshness.",
        tradeoff:
          "Tier 3 lacks live web grounding and must explicitly warn users not to assume fresh verification.",
      },
      {
        title: "Server-side regex HTML extraction instead of headless Chromium",
        description:
          "Parses fetched URL HTML directly in Node/Express, stripping scripts, styles, and SVGs without Puppeteer or Playwright.",
        why: "Keeps cold starts fast and compatible with lightweight serverless functions and Electron binaries.",
        tradeoff:
          "Cannot execute client-side JavaScript on SPA-only news sites.",
      },
    ],
    limitations: [
      "Model confidence scores reflect LLM evidence synthesis, not statistically calibrated factual accuracy; linked citations require human review.",
      "Tier 3 fallback operates without Google Search grounding and relies solely on pre-trained weights — fresh verification is never implied.",
      "Server-side HTML scraping cannot extract body text from heavily client-rendered JavaScript-only news pages.",
    ],
    lessons:
      "Resilient AI products pair multi-tier failover and caching with radical UI honesty: when live grounding drops out, tell the user explicitly instead of presenting stale memory as verified fact.",
    scenarios: [
      {
        id: "verify",
        label: "Analyze News Article",
        input:
          "Breaking claim: ‘Scientists confirm that drinking hot lemon water cures type 2 diabetes within 30 days.’",
        status: "success",
        outcome:
          "VERDICT: FAKE (97% Confidence) — 2 atomic medical claims extracted and refuted via Harvard Health Publishing and American Diabetes Association citations.",
        steps: [
          {
            title: "Deconstruct claims",
            description:
              "Isolate checkable factual propositions from viral phrasing.",
            detail: "Input -> 2 discrete medical claims extracted",
          },
          {
            title: "Search Grounding",
            description:
              "Query Google Search grounding for authoritative medical sources.",
            detail: "Google Search -> Harvard Health & ADA guidelines",
          },
          {
            title: "Score Credibility",
            description:
              "Emit structured label, per-claim verdicts, reasoning, and citation URLs.",
            detail: "Verdict: FAKE (per-claim FALSE, 2 citations linked)",
          },
          {
            title: "Persist & Cache",
            description:
              "Store record in data/db.json with 24h normalized input cache.",
            detail: "Cached 24h -> visible in Global Analytics Dashboard",
          },
        ],
      },
      {
        id: "fallback",
        label: "Search Quota Fallback",
        input:
          "Traffic spike triggers HTTP 429 quota exhaustion on Gemini 2.5 Flash and Search Grounding.",
        status: "fallback",
        outcome:
          "FALLBACK ACTIVE — Routed through Tier 2 / Tier 3 fallback. Claim analyzed from fallback model; fresh verification is not implied without Search grounding.",
        steps: [
          {
            title: "Detect Quota Error",
            description:
              "Primary Gemini 2.5 Flash + Search endpoint returns HTTP 429.",
            detail: "HTTP 429 -> trigger 3-tier failover engine",
          },
          {
            title: "Switch to Tier 2",
            description:
              "Retry with Gemini 3.1 Flash Lite while preserving Google Search grounding.",
            detail: "gemini-3.1-flash-lite + Search -> Tier 2 attempt",
          },
          {
            title: "Explain freshness",
            description:
              "When Search quota is also exhausted, invoke Tier 3 searchless mode with explicit UI caveat.",
            detail:
              "Gemini 3.1 Flash Lite without Search -> degraded freshness disclosed",
          },
        ],
      },
    ],
  },
];

export const services: {
  title: string;
  description: string;
  deliverable: string;
  projectType: ProjectType;
  projectSlug: string;
  bullets: string[];
}[] = [
  {
    title: "Enterprise RAG & Access-Controlled Search",
    description:
      "Production knowledge workspaces enforcing department permissions before retrieval, blending dense + BM25 hybrid search, and isolating structured SQL analytics.",
    deliverable: "Architecture + Tested Implementation + Docker Compose Handoff",
    projectType: "RAG knowledge system",
    projectSlug: "finsight",
    bullets: [
      "3-layer RBAC: JWT role re-validation, pre-LLM guard & store filters",
      "Hybrid retrieval (ChromaDB + BM25 + RRF + Cohere reranking)",
      "Sandboxed in-memory DuckDB Text-to-SQL with automatic RAG fallback",
      "Role-scoped Redis cache (< 20ms replay) & OWASP regression suite",
    ],
  },
  {
    title: "Deterministic AI Agents & MCP Tool Servers",
    description:
      "Multi-agent workflows and stdio MCP servers grounded in static/AST pre-scans, plain-code reconciliation, durable webhook queues, and fail-closed policies.",
    deliverable: "Agent Pipeline + MCP Server + CI/SARIF Integration",
    projectType: "AI agent / workflow",
    projectSlug: "ai-code-review-agent",
    bullets: [
      "Zero-token static & AST pre-scans constraining what agents claim",
      "CrewAI Flows / LangGraph crews with plain-code deterministic scoring",
      "Custom MCP tool servers for Claude Code, Cursor & internal IDEs",
      "Durable FastAPI webhook queues, slash commands & SARIF v2.1.0",
    ],
  },
  {
    title: "LLM Reliability Audits & Evaluation Harnesses",
    description:
      "Measure when models are wrong and harden brittle prototypes with RAGAS/DeepEval harnesses, quota-free regression suites, failover chains, and cost/latency tuning.",
    deliverable: "Technical Audit + Automated Eval Harness + Remediation Plan",
    projectType: "LLM reliability audit",
    projectSlug: "factscope-ai",
    bullets: [
      "Dual-track evals (RAGAS, DeepEval & quota-free exact-match gates)",
      "Multi-tier model & search failover with exponential backoff retries",
      "Role-scoped caching, rate limiting & token-cost profiling",
      "Prompt-injection hardening & OWASP LLM security regression suites",
    ],
  },
];

export const capabilities = [
  {
    title: "Agent & MCP Security",
    detail: "MCP · SQL AST validation · Default-deny RBAC · PII guard · Audit logs · OWASP MCP Top 10",
    projectSlug: "mcp-secure-db",
  },
  {
    title: "Hybrid Retrieval & RBAC",
    detail: "ChromaDB · SQLite FTS5 · DuckDB · Cohere Rerank · Redis",
    projectSlug: "finsight",
  },
  {
    title: "Multi-Agent & MCP Systems",
    detail: "CrewAI Flows · LangGraph · Tree-Sitter AST · MCP · SARIF v2.1.0",
    projectSlug: "ai-code-review-agent",
  },
  {
    title: "Evals & Automated Testing",
    detail: "RAGAS · DeepEval · 1,300+ Pytest & CI Matrix Tests · OWASP",
    projectSlug: "ai-code-review-agent",
  },
  {
    title: "Full-Stack & Deployment",
    detail: "Python · FastAPI · React 19 · TypeScript · Docker Compose · Azure ML",
    projectSlug: "finsight",
  },
];

export function getProject(slug: string) {
  return projects.find(project => project.slug === slug);
}

export function getScenario(project: Project, id: string) {
  return (
    project.scenarios.find(scenario => scenario.id === id) ??
    project.scenarios[0]
  );
}

export function moveStep(current: number, delta: number, count: number) {
  return Math.max(0, Math.min(count - 1, current + delta));
}

export function getPortfolioFacts() {
  return [
    profile.biography,
    profile.experience,
    `Location & Availability: ${profile.location}. ${profile.availability}.`,
    `Contact: ${profile.email}. GitHub: ${profile.github}. LinkedIn: ${profile.linkedin}. CV: ${profile.resume}.`,
    ...capabilities.map(c => `Capability: ${c.title} — ${c.detail}.`),
    ...projects.map(
      p =>
        `${p.title} (${p.category} | ${p.deploymentModel}): Tech stack: ${p.stack.join(", ")}. ${p.description} ${p.contribution} Evidence: ${p.evidence.map(e => `${e.value} ${e.label}: ${e.scope}`).join(" ")} Limitations: ${p.limitations.join(" ")} Case study: /projects/${p.slug}. Source: ${p.repository}.`
    ),
    ...services.map(
      s =>
        `Advisory / Consulting: ${s.title}. ${s.description} Deliverable: ${s.deliverable}.`
    ),
    "Primary focus: AI Engineer roles (AI agents, RAG, MCP), including Applied AI, LLM, AI Agent and Forward Deployed Engineer roles, at startups, AI-native teams, open-source companies and product teams in Pakistan (remote worldwide from UTC+5, or on-site in Lahore), alongside selective technical advisory. Flagship: mcp-secure-db, published on npm with a container image and Helm chart.",
  ].join("\n");
}
