import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Container,
  Download,
  Github,
  Linkedin,
  MapPin,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { profile } from "@shared/portfolio";
import { HeroWordRotator } from "./HeroWordRotator";

const proofRows = [
  {
    slug: "mcp-secure-db",
    title: "mcp-secure-db (on npm)",
    metric: "547 tests · 6 independent layers · OWASP MCP Top 10 mapped",
    detail: "Default-deny RBAC · SQL AST validation · sandbox · PII guard · audit log",
  },
  {
    slug: "ai-code-review-agent",
    title: "AI Code Review Agent",
    metric: "750+ tests (Py 3.10–3.13) · 14-case regression suite",
    detail: "CrewAI Flows · Semgrep/Bandit/AST · 8 MCP tools · 15 slash cmds",
  },
  {
    slug: "finsight",
    title: "FinSight Enterprise RAG",
    metric: "90 automated tests · 0.93 RBAC · <20ms Redis cache",
    detail: "3-layer RBAC · ChromaDB + FTS5 RRF · DuckDB SQL sandbox",
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden pt-24 sm:pt-28 pb-10 sm:pb-14 border-b border-white/10"
    >
      {/* Subtle ambient glow */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(100,216,195,0.08)_0%,_transparent_62%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10 lg:gap-10 py-2 sm:py-6">
          {/* Left Column: Senior Full-Stack AI Positioning */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#64D8C3]/30 bg-[#64D8C3]/[0.07] px-3.5 py-1.5 mb-5 max-w-full">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs text-[#64D8C3] font-medium leading-snug">
                {profile.availability}
              </span>
            </div>

            <p className="font-mono text-xs sm:text-sm text-neutral-300 mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-white font-semibold">{profile.name}</span>
              <span className="text-neutral-600" aria-hidden="true">
                ·
              </span>
              <span className="text-[#64D8C3]">{profile.role}</span>
            </p>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.07]">
              I build AI agents that are{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-[#64D8C3]">
                safe on real company data.
              </span>
            </h1>

            <p className="mt-4 flex flex-wrap items-center gap-x-1.5 font-mono text-xs sm:text-sm text-neutral-400">
              <span>Enforced in code before any model runs, so agents stay</span>
              <HeroWordRotator
                words={[
                  "read-only.",
                  "role-aware.",
                  "PII-safe.",
                  "audited.",
                  "tested.",
                ]}
              />
            </p>

            <p className="mt-5 text-base sm:text-[17px] text-neutral-300 leading-relaxed max-w-xl">
              {profile.introduction}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-[#64D8C3] px-6 py-3 text-sm font-semibold text-[#090d16] hover:bg-[#80e5d3] shadow-[0_0_24px_rgba(100,216,195,0.28)] transition-colors duration-200"
              >
                Explore Flagship Work
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white hover:border-[#64D8C3]/60 hover:bg-white/[0.08] transition-colors duration-200"
              >
                <Download size={15} className="text-[#64D8C3]" aria-hidden="true" />
                Download Resume
              </a>

              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hamza Ali on GitHub"
                  className="p-2.5 rounded-full border border-white/15 text-neutral-300 hover:text-white hover:border-[#64D8C3]/60 hover:bg-white/5 transition-colors duration-200"
                >
                  <Github size={18} aria-hidden="true" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hamza Ali on LinkedIn"
                  className="p-2.5 rounded-full border border-white/15 text-neutral-300 hover:text-white hover:border-[#64D8C3]/60 hover:bg-white/5 transition-colors duration-200"
                >
                  <Linkedin size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-[#64D8C3]" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Container size={13} className="text-[#64D8C3]" aria-hidden="true" />
                Python · TypeScript · MCP · RAG · Evals
              </span>
            </div>
            <p className="mt-3 font-mono text-xs text-neutral-400 leading-relaxed">
              <span className="text-[#64D8C3] font-semibold">Now:</span> {profile.now}
            </p>
          </div>

          {/* Right Column: Engineering Snapshot */}
          <div className="relative w-full max-w-lg mx-auto lg:ml-auto">
            <div
              className="absolute -inset-3 rounded-3xl bg-[#64D8C3]/10 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative rounded-3xl border border-white/15 bg-[#0c1220]/95 p-5 sm:p-6 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/10">
                <span className="font-mono text-xs text-[#64D8C3] tracking-wider uppercase flex items-center gap-2">
                  <Terminal size={14} aria-hidden="true" /> Engineering Snapshot
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  1,300+ Automated Tests
                </span>
              </div>

              <blockquote className="mt-4 rounded-2xl border border-[#64D8C3]/20 bg-[#64D8C3]/[0.05] px-4 py-3">
                <p className="font-mono text-xs text-neutral-200 leading-relaxed flex items-start gap-2">
                  <ShieldCheck
                    size={15}
                    className="text-[#64D8C3] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>&ldquo;{profile.philosophy}&rdquo;</span>
                </p>
              </blockquote>

              <div className="mt-4 space-y-2.5">
                {proofRows.map(item => (
                  <Link
                    key={item.slug}
                    href={`/projects/${item.slug}`}
                    className="group block rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 hover:border-[#64D8C3]/50 hover:bg-[#64D8C3]/[0.05] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-white group-hover:text-[#64D8C3] transition-colors">
                        {item.title}
                      </span>
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="text-neutral-500 group-hover:text-[#64D8C3] transition-colors shrink-0"
                      />
                    </div>
                    <p className="font-mono text-xs text-[#64D8C3] mt-1">
                      {item.metric}
                    </p>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      {item.detail}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Verified Proof Ribbon */}
        <div className="mt-8 pt-6 border-t border-white/10 pr-0 lg:pr-10">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            <div>
              <dd className="font-display text-2xl sm:text-3xl font-bold text-white">
                1,300+ Tests
              </dd>
              <dt className="mt-1 text-xs text-neutral-400">
                Automated, across mcp-secure-db, AI Code Review Agent &amp; FinSight
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl sm:text-3xl font-bold text-[#64D8C3]">
                4 AI Systems
              </dd>
              <dt className="mt-1 text-xs text-neutral-400">
                Shipped end to end and open source: agents, RAG, text-to-SQL, MCP
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl sm:text-3xl font-bold text-white">
                0 Leaks
              </dd>
              <dt className="mt-1 text-xs text-neutral-400">
                Across 6 roles in FinSight&apos;s RBAC security tests
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl sm:text-3xl font-bold text-white">
                On npm
              </dd>
              <dt className="mt-1 text-xs text-neutral-400">
                mcp-secure-db runs with one <code className="font-mono">npx</code> command
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
