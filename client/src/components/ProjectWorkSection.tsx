import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Container,
  Database,
  Github,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { projects, type Project } from "@shared/portfolio";
import { ProjectVideoEmbed } from "./ProjectVideoEmbed";

const PROJECT_META: Record<
  string,
  {
    badge: string;
    icon: typeof Bot;
    highlights: string[];
  }
> = {
  "mcp-secure-db": {
    badge: "Flagship · Secure MCP for AI Agents",
    icon: ShieldCheck,
    highlights: [
      "Lets AI agents query a database read-only over MCP, behind 6 independent layers",
      "Default-deny RBAC per role and per agent identity, with custom roles in policy.yaml",
      "SQL AST validation resolves aliases, CTEs and views before checking columns",
      "PII blocked in the query, the engine and the results; human approval via OIDC",
      "547 tests incl. bypass, fuzz & red-team cases · published on npm, GHCR & Helm",
    ],
  },
  "ai-code-review-agent": {
    badge: "Multi-Agent PR Review · 8 MCP Tools",
    icon: Bot,
    highlights: [
      "750+ automated tests on Python 3.10–3.13 CI matrix + 14-case exact-line regression suite",
      "Zero-token pre-scans: Semgrep, Bandit, Ruff, AST constant folder & call-graph index",
      "Parallel 3-agent CrewAI Flows crew + plain-code deterministic reconciler",
      "15 PR slash commands with author-association RBAC & 8-tool MCP server",
      "Durable SQLite WAL queue, GitHub Action, GitLab/Bitbucket adapters & SARIF v2.1.0",
    ],
  },
  finsight: {
    badge: "Enterprise RAG · 3-Layer RBAC",
    icon: Database,
    highlights: [
      "3-layer RBAC: JWT + live DB role re-fetch, pre-LLM guard & store filters",
      "4-stage hybrid retrieval: ×3 expansion, ChromaDB + SQLite FTS5 RRF + Cohere v3",
      "In-memory DuckDB SQL sandbox (external_access=False, 256MB, 10s timer)",
      "Role-isolated Redis 7 cache (< 20ms streaming replay) & SlowAPI rate limits",
      "90 automated tests passed (60 API/RBAC, 20 OWASP, 5 cache, 5 NDJSON stream)",
    ],
  },
  "factscope-ai": {
    badge: "Web + Desktop · Live Search Grounding",
    icon: CheckCircle2,
    highlights: [
      "Decomposes raw text or scraped URLs into 2–4 atomic verifiable claims",
      "3-tier Gemini failover separating model quotas from Google Search quotas",
      "24-hour normalized input & URL cache eliminating redundant API billing",
      "Contextual post-analysis Q&A with full report injection & analytics DB",
      "Decoupled React 19 / Express web app + Electron 36 native tray desktop build",
    ],
  },
};

function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  const [tab, setTab] = useState<"overview" | "arch">("overview");
  const meta = PROJECT_META[project.slug] ?? {
    badge: "Production AI System",
    icon: Layers,
    highlights: [project.summary],
  };
  const IconComponent = meta.icon;

  return (
    <article
      className={`group relative rounded-3xl border border-white/10 bg-[#0c1220] overflow-hidden transition-colors duration-200 hover:border-[#64D8C3]/50 shadow-xl ${
        featured
          ? "lg:col-span-2 grid grid-cols-1 lg:grid-cols-12"
          : "flex flex-col"
      }`}
    >
      {/* Media Column */}
      <div
        className={`relative bg-black/50 overflow-hidden ${
          featured
            ? "lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] border-b lg:border-b-0 lg:border-r border-white/10"
            : "aspect-[16/10] border-b border-white/10"
        }`}
      >
        <img
          src={`${project.image}-800.webp`}
          srcSet={`${project.image}-480.webp 480w, ${project.image}-800.webp 800w, ${project.image}-1280.webp 1280w`}
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          alt={`${project.title} walkthrough preview`}
          width={800}
          height={500}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "low"}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0c1220] via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 pr-3">
          <span className="font-mono text-[10px] text-neutral-200 bg-black/75 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-full">
            0{index + 1}
          </span>
          <span className="font-mono text-[10px] text-[#64D8C3] bg-[#090d16]/85 backdrop-blur-md border border-[#64D8C3]/35 px-2.5 py-1 rounded-full font-medium">
            {meta.badge}
          </span>
        </div>

        {/* Narrated walkthrough trigger */}
        <div className="absolute bottom-3 right-3">
          {project.video && (
            <ProjectVideoEmbed
              title={project.title}
              videoUrl={project.video}
              poster={`${project.image}-1280.webp`}
              compact
            />
          )}
        </div>
      </div>

      {/* Content Column */}
      <div
        className={`p-6 sm:p-7 flex-1 flex flex-col justify-between ${
          featured ? "lg:col-span-6" : ""
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-lg bg-[#64D8C3]/10 border border-[#64D8C3]/25 flex items-center justify-center text-[#64D8C3] shrink-0">
                <IconComponent size={16} aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-[#64D8C3] transition-colors"
                >
                  {project.title}
                </Link>
              </h3>
            </div>

            {/* Summary / Under the Hood toggle */}
            <div
              className="flex items-center border border-white/10 rounded-full p-0.5 bg-white/[0.02]"
              role="group"
              aria-label={`${project.title} view mode`}
            >
              <button
                type="button"
                data-compact=""
                aria-pressed={tab === "overview"}
                onClick={() => setTab("overview")}
                className={`font-mono text-[10px] px-2.5 py-1 rounded-full transition-colors ${
                  tab === "overview"
                    ? "bg-[#64D8C3]/20 text-[#64D8C3] font-semibold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                data-compact=""
                aria-pressed={tab === "arch"}
                onClick={() => setTab("arch")}
                className={`font-mono text-[10px] px-2.5 py-1 rounded-full transition-colors ${
                  tab === "arch"
                    ? "bg-[#64D8C3]/20 text-[#64D8C3] font-semibold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Architecture
              </button>
            </div>
          </div>

          <p className="font-mono text-[11px] text-neutral-400 flex items-center gap-1.5 mb-3">
            <Container size={12} className="text-[#64D8C3] shrink-0" aria-hidden="true" />
            <span>{project.deploymentModel}</span>
          </p>

          {tab === "overview" ? (
            <div>
              <p className="text-sm text-neutral-300 leading-relaxed mb-4">
                {project.summary}
              </p>

              {/* Verified Metric Tiles */}
              <div
                className={`grid gap-2.5 pt-3 border-t border-white/10 font-mono text-xs ${
                  featured ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"
                }`}
              >
                {project.evidence.slice(0, featured ? 3 : 2).map(item => (
                  <div
                    key={item.label}
                    className="bg-white/[0.025] border border-white/10 rounded-xl p-2.5"
                  >
                    <span className="font-bold text-[#64D8C3] text-sm block">
                      {item.value}
                    </span>
                    <span className="text-neutral-400 text-[11px] block mt-0.5 line-clamp-1">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <p className="font-mono text-[10px] text-[#64D8C3] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <ShieldCheck size={13} aria-hidden="true" /> Verified System
                Architecture
              </p>
              <ul className="space-y-1.5">
                {meta.highlights.map(bullet => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 font-mono text-xs text-neutral-200"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#64D8C3] mt-1.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Tags & Action Links */}
        <div className="pt-4 mt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, featured ? 5 : 3).map(tag => (
              <span
                key={tag}
                className="font-mono text-[10px] text-neutral-300 border border-white/10 bg-white/[0.03] px-2.5 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-300 hover:text-white transition-colors"
              aria-label={`View ${project.title} source on GitHub`}
            >
              <Github size={14} aria-hidden="true" />
              <span>Repo</span>
            </a>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#64D8C3] hover:text-white transition-colors"
              aria-label={`Explore the case study — ${project.title}`}
            >
              Case Study <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectWorkSection() {
  return (
    <section id="work" className="section-wrap work-section scroll-mt-24">
      <div className="section-heading">
        <p className="font-mono text-sm mb-3 flex items-center gap-2 select-none">
          <span className="text-neutral-500">[</span>
          <span className="text-[#64D8C3] font-semibold">01</span>
          <span className="text-neutral-500">//</span>
          <span className="text-neutral-300 uppercase tracking-[0.25em]">
            flagship work
          </span>
          <span className="text-neutral-500">]</span>
        </p>
        <h2 className="font-display text-3xl md:text-4xl xl:text-[2.6rem] font-bold tracking-tight text-white max-w-3xl">
          Four end-to-end AI systems,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#64D8C3] to-[#80E5D3]">
            built for real failure modes.
          </span>
        </h2>
        <p className="section-description max-w-2xl text-neutral-400">
          Packaged with Docker Compose and documented with Architecture Decision
          Records, evaluation harnesses, and narrated walkthroughs — inspect the
          full code and trade-offs behind each system.
        </p>
      </div>

      {/* Editorial Grid: Spotlight #1 full-width + #2 & #3 side-by-side */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={i}
            featured={
              i === 0 ||
              // widen a last card that would otherwise sit alone in its row
              (projects.length % 2 === 0 && i === projects.length - 1)
            }
          />
        ))}
      </div>
    </section>
  );
}
