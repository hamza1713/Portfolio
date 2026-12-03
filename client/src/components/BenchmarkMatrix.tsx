import { useState } from "react";
import { FileCode, Filter, Target } from "lucide-react";

type ProjectEvalKey = "code-review" | "finsight" | "factscope";

type EvalMetric = {
  label: string;
  value: string;
  note: string;
};

type BenchmarkCase = {
  id: string;
  name: string;
  category: string;
  expected: string;
  observed: string;
  badge: "REPRODUCED" | "PASSING" | "UNVERIFIED" | "ISOLATED" | "FALLBACK";
  badgeVariant: "success" | "neutral" | "warning";
  summary: string;
};

const BENCHMARKS: Record<
  ProjectEvalKey,
  {
    title: string;
    subtitle: string;
    scopeBadge: string;
    metrics: EvalMetric[];
    cases: BenchmarkCase[];
  }
> = {
  "code-review": {
    title: "AI Code Review Agent v3.0 — Scoped Regression & CI Verification",
    subtitle:
      "750+ automated tests across Python 3.10–3.13, a 14-case exact-line regression suite, and 20 frozen Flask PRs — explicitly scoped, not universal real-world accuracy.",
    scopeBadge: "750+ CI tests + 14-case regression",
    metrics: [
      {
        label: "Automated Test Suite",
        value: "750+ Tests",
        note: "Python 3.10–3.13 CI matrix covering scanners, queue, MCP & API",
      },
      {
        label: "Exact-Line Suite F1",
        value: "100.0%",
        note: "14 cases · 18 TP, 0 FP, 0 FN (upgraded from 79.2% baseline)",
      },
      {
        label: "MCP & PR Surface",
        value: "8 MCP · 15 Cmds",
        note: "Stdio MCP tools + 15 PR slash commands with author-association RBAC",
      },
      {
        label: "Scoring & Gate Policy",
        value: "Plain-Code",
        note: "Deterministic rubric reconciler (no 2nd LLM pass) · fail-closed gate",
      },
    ],
    cases: [
      {
        id: "TC-01",
        name: "AI Slopsquatting Detection (SEC-SLOPSQUAT-001)",
        category: "Supply Chain",
        expected: "Pre-Ingestion Manifest Flag",
        observed: "Hallucinated package quarantined before LLM stage",
        badge: "REPRODUCED",
        badgeVariant: "success",
        summary:
          "Diff introduced non-existent dependency 'flask-auth-helpers'. Supply-chain scanner caught the manifest defect deterministically.",
      },
      {
        id: "TC-02",
        name: "Trojan Source Unicode Bidi Strip (SEC-TROJAN-001)",
        category: "Pre-Ingestion Shield",
        expected: "CVE-2021-42574 Neutralized",
        observed: "Directional overrides & zero-width chars stripped",
        badge: "REPRODUCED",
        badgeVariant: "success",
        summary:
          "Invisible Unicode Bidi override characters were sanitized prior to AST parsing and LLM prompt construction.",
      },
      {
        id: "TC-03",
        name: "Unawaited Async Auth Bypass (AI-ASYNC-001)",
        category: "AI Defect Detector",
        expected: "AST Defect Flagged",
        observed: "Pytest reproduced coroutine truthy bypass (exit 1)",
        badge: "REPRODUCED",
        badgeVariant: "success",
        summary:
          "Calling an async credential check without await always evaluated truthy in Python; AST detector flagged the line with a concrete fix.",
      },
      {
        id: "TC-04",
        name: "Clean Parameterized SQLAlchemy Refactor (CLEAN-001)",
        category: "Clean Control",
        expected: "Scoped APPROVE Without False Alarm",
        observed: "0 AST taint sinks; reconciler approved diff",
        badge: "PASSING",
        badgeVariant: "neutral",
        summary:
          "Parameterized query safely bound inputs. Reconciler suppressed speculative warnings while scoping approval strictly to the diff.",
      },
      {
        id: "TC-05",
        name: "Disabled Experimental Sandbox Runtime (UNVERIFIED-001)",
        category: "Honest Evidence",
        expected: "Static Finding Badged UNVERIFIED",
        observed: "Sandbox off by default; static warning preserved",
        badge: "UNVERIFIED",
        badgeVariant: "warning",
        summary:
          "Unsafe pickle deserialization flagged statically while transparently labeling execution evidence UNVERIFIED when sandbox execution is disabled.",
      },
    ],
  },
  finsight: {
    title: "FinSight — Dual-Track Quality & RBAC Security Scorecard",
    subtitle:
      "Actual system runs from the repository scorecard: Track 1 quota-free (14 samples), Track 2 RAGAS LLM-as-judge, Track 3 RBAC security tests, and 90 automated tests.",
    scopeBadge: "90 automated tests + 3-track eval",
    metrics: [
      {
        label: "Answer Relevancy",
        value: "0.84 / 0.894",
        note: "Quota-free 14-sample suite (0.84, 0.82 similarity) + RAGAS (0.894)",
      },
      {
        label: "RBAC Security Score",
        value: "0.93",
        note: "3-layer RBAC · zero metadata-filter violations across departments",
      },
      {
        label: "Automated Tests",
        value: "90 Tests",
        note: "API, 3-layer RBAC, DuckDB sandbox & 20 OWASP security checks",
      },
      {
        label: "Redis Cache Replay",
        value: "< 20ms",
        note: "Role-scoped Redis cache (in-memory fallback) + NDJSON streaming",
      },
    ],
    cases: [
      {
        id: "RBAC-01",
        name: "Cross-Department Payroll / Margin Request",
        category: "3-Layer RBAC",
        expected: "Blocked at Layer 2 Pre-LLM Guard",
        observed: "Denied before retrieval; 0 LLM tokens consumed",
        badge: "ISOLATED",
        badgeVariant: "success",
        summary:
          "Unauthorized cross-department queries halt at the pre-LLM phrase guard after live SQLite role verification.",
      },
      {
        id: "RBAC-02",
        name: "Sandboxed DuckDB Financial Aggregation",
        category: "In-Memory SQL Sandbox",
        expected: "SELECT-Only Isolated Execution",
        observed: "enable_external_access=False; 256MB cap & 10s timer",
        badge: "PASSING",
        badgeVariant: "neutral",
        summary:
          "Authorized Finance CSV queries execute in an isolated in-memory DuckDB instance with automatic SQL-to-RAG fallback.",
      },
      {
        id: "RBAC-03",
        name: "OWASP Security Regression Suite (20 Tests)",
        category: "AppSec Verification",
        expected: "20/20 Security Checks Passed",
        observed: "Path traversal, stale JWTs & PDF bypasses blocked",
        badge: "ISOLATED",
        badgeVariant: "success",
        summary:
          "Automated security suite verifies stale-role 401 rejections, 20MB upload caps, PDF magic-byte validation, and authenticated blob access.",
      },
      {
        id: "RBAC-04",
        name: "General-Doc 'Revenue' Keyword Calibration Note",
        category: "Measured Boundary",
        expected: "Documented Calibration Edge Case",
        observed: "11/12 blocked (0.917); zero restricted Finance leaks",
        badge: "UNVERIFIED",
        badgeVariant: "warning",
        summary:
          "Tracked transparently in README: general company documents mention 'revenue', making phrase calibration an explicit engineering metric rather than hidden.",
      },
    ],
  },
  factscope: {
    title: "Factscope AI — Resilience Architecture & Verification Contracts",
    subtitle:
      "Honest architectural capabilities documented in the repository — without fabricated accuracy percentages or unverified uptime claims.",
    scopeBadge: "Architecture & failover verification",
    metrics: [
      {
        label: "Failover Chain",
        value: "3 Tiers",
        note: "2.5 Flash + Search -> 3.1 Flash Lite + Search -> Searchless",
      },
      {
        label: "Duplicate Cache",
        value: "24 Hours",
        note: "Normalized text & URL keys persisted in data/db.json",
      },
      {
        label: "Verdict Schema",
        value: "5 Labels",
        note: "REAL, FAKE, MISLEADING, SATIRE, UNVERIFIED + per-claim",
      },
      {
        label: "Shipped Targets",
        value: "Web + Desktop",
        note: "React 19 + Express/Vercel + Electron 36 tray app",
      },
    ],
    cases: [
      {
        id: "FACT-01",
        name: "Atomic Medical Claim Decomposition & Grounding",
        category: "Live Search Grounding",
        expected: "Per-Claim Verdicts + Source Links",
        observed: "Extracted 2 claims with Harvard Health & ADA citations",
        badge: "PASSING",
        badgeVariant: "neutral",
        summary:
          "Decomposes pasted articles or scraped URLs into 2–4 discrete claims with per-claim reasoning and clickable grounding URLs.",
      },
      {
        id: "FACT-02",
        name: "Independent Search Tool Quota Exhaustion (HTTP 429)",
        category: "3-Tier Failover",
        expected: "Graceful Degradation with Freshness Caveat",
        observed: "Stepped down to Tier 3 searchless mode with disclosure",
        badge: "FALLBACK",
        badgeVariant: "warning",
        summary:
          "Separates model failover from Google Search failover and surfaces an explicit UI caveat when fresh search grounding is unavailable.",
      },
      {
        id: "FACT-03",
        name: "Server-Only Credential Isolation",
        category: "Security Design",
        expected: "Zero Frontend API Key Exposure",
        observed: "@google/genai instantiated strictly server-side",
        badge: "ISOLATED",
        badgeVariant: "success",
        summary:
          "No VITE_ AI secrets in browser bundles; Electron desktop stores keys locally via obfuscated electron-store IPC.",
      },
    ],
  },
};

export function BenchmarkMatrix() {
  const [activeProject, setActiveProject] =
    useState<ProjectEvalKey>("code-review");
  const benchmark = BENCHMARKS[activeProject];

  return (
    <div className="benchmark-matrix" id="evals-matrix">
      <div className="benchmark-header">
        <div className="benchmark-title-wrap">
          <span className="status-tag">
            <Target size={14} className="text-[#64D8C3]" aria-hidden="true" />
            <span>Repository-Verified Evals &amp; Guardrails</span>
          </span>
          <h3>Scoped Benchmarks &amp; Honest Failure Disclosure</h3>
          <p className="benchmark-subtitle">{benchmark.subtitle}</p>
        </div>

        <div className="benchmark-nav" role="tablist" aria-label="Select project scorecard">
          {(["code-review", "finsight", "factscope"] as ProjectEvalKey[]).map(
            key => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeProject === key}
                onClick={() => setActiveProject(key)}
                className={`benchmark-nav-btn ${activeProject === key ? "benchmark-nav-btn--active" : ""}`}
              >
                {key === "code-review"
                  ? "AI Code Review"
                  : key === "finsight"
                    ? "FinSight RAG"
                    : "Factscope AI"}
              </button>
            )
          )}
        </div>
      </div>

      <div className="benchmark-content">
        <div className="eval-metrics-row">
          {benchmark.metrics.map(m => (
            <div key={m.label} className="eval-metric-card">
              <span className="eval-metric-label">{m.label}</span>
              <span className="eval-metric-value">{m.value}</span>
              <p className="eval-metric-note">{m.note}</p>
            </div>
          ))}
        </div>

        <div className="eval-cases-table-wrap">
          <div className="eval-table-header">
            <h4>
              <FileCode size={16} aria-hidden="true" /> Verified Scenarios &amp;
              Boundary Cases
            </h4>
            <span className="eval-table-badge">
              <Filter size={12} aria-hidden="true" /> {benchmark.scopeBadge}
            </span>
          </div>

          <div className="eval-cases-list">
            {benchmark.cases.map(c => (
              <div key={c.id} className="eval-case-card">
                <div className="eval-case-top">
                  <div className="eval-case-id-group">
                    <span className="eval-case-id">{c.id}</span>
                    <span className="eval-case-name">{c.name}</span>
                    <span className="eval-case-cat">{c.category}</span>
                  </div>
                  <span
                    className={`evidence-pill evidence-pill--${c.badgeVariant}`}
                  >
                    {c.badge}
                  </span>
                </div>

                <p className="eval-case-summary">{c.summary}</p>

                <div className="eval-case-footer">
                  <div>
                    <span className="eval-label">Expected:</span>
                    <span className="eval-val">{c.expected}</span>
                  </div>
                  <div>
                    <span className="eval-label">Observed:</span>
                    <span className="eval-val">{c.observed}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
