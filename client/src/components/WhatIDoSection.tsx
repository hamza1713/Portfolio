import { Link } from "wouter";
import { ArrowUpRight, BadgeCheck, ShieldCheck, Terminal, Wrench } from "lucide-react";
import { profile } from "@shared/portfolio";

const pillars = [
  {
    icon: Wrench,
    title: "Build",
    text: "AI agents, RAG and text-to-SQL, end to end: FastAPI and TypeScript backends, React frontends, Docker and CI.",
    links: [
      ["FinSight", "/projects/finsight"],
      ["AI Code Review Agent", "/projects/ai-code-review-agent"],
      ["Factscope AI", "/projects/factscope-ai"],
    ],
  },
  {
    icon: ShieldCheck,
    title: "Make it safe",
    text: "Access control before retrieval, SQL checked before it reaches the database, PII blocking, audit logs and secure MCP servers.",
    links: [
      ["mcp-secure-db", "/projects/mcp-secure-db"],
      ["FinSight", "/projects/finsight"],
    ],
  },
  {
    icon: BadgeCheck,
    title: "Prove it",
    text: "1,300+ automated tests, evals and benchmarks, and the known limits written down for every project.",
    links: [
      ["Benchmarks & evals", "/#lab"],
      ["Engineering notes", "/#notes"],
    ],
  },
] as const;

const roles = ["AI Engineer", "Applied AI / LLM Engineer", "AI Agent Engineer", "Forward Deployed Engineer"];

export function WhatIDoSection() {
  return (
    <section id="what-i-do" aria-labelledby="what-i-do-title" className="section-wrap scroll-mt-24 border-t border-white/10">
      <div className="section-heading">
        <p className="font-mono text-sm mb-3 flex items-center gap-2 select-none">
          <span className="text-neutral-500">[</span>
          <span className="text-neutral-300 uppercase tracking-[0.25em]">what I do</span>
          <span className="text-neutral-500">]</span>
        </p>
        <h2 id="what-i-do-title" className="font-display text-3xl md:text-4xl xl:text-[2.6rem] font-bold tracking-tight text-white max-w-3xl">
          I build it, make it safe,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#64D8C3] to-[#80E5D3]">and prove it.</span>
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {pillars.map(({ icon: Icon, title, text, links }) => (
          <article key={title} className="rounded-3xl border border-white/10 bg-[#0c1220] p-6 flex flex-col">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#64D8C3]/30 bg-[#64D8C3]/10 text-[#64D8C3]">
              <Icon size={19} aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-white mt-4 mb-2">{title}</h3>
            <p className="text-sm text-neutral-300 leading-relaxed m-0 flex-1">{text}</p>
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-2">
              {links.map(([label, href]) => {
                const cls = "font-mono text-[11px] text-neutral-200 border border-white/10 bg-white/[0.03] rounded-full px-2.5 py-1 hover:border-[#64D8C3]/60 hover:text-[#64D8C3] transition-colors";
                const inner = <>{label} <span aria-hidden="true">↗</span></>;
                // In-page anchors need a plain link; project pages go through the router.
                return href.startsWith("/#") ? (
                  <a key={label} href={href} className={cls}>{inner}</a>
                ) : (
                  <Link key={label} href={href} className={cls}>{inner}</Link>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-neutral-400 mr-1">Roles I&apos;m a fit for:</span>
        {roles.map(role => (
          <span key={role} className="font-mono text-xs text-[#64D8C3] border border-[#64D8C3]/30 bg-[#64D8C3]/[0.07] rounded-full px-3 py-1">
            {role}
          </span>
        ))}
      </div>

      {/* Live challenge: runs on GitHub against the published mcp-secure-db package */}
      <div className="mt-8 rounded-3xl border border-[#7cc4ff]/40 bg-gradient-to-r from-[#0b1a2e] via-[#0c1220] to-[#0c1220] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#7cc4ff] mb-2 flex items-center gap-2">
            <Terminal size={13} aria-hidden="true" /> Live challenge · runs on GitHub
          </p>
          <h3 className="font-display text-2xl font-bold text-white m-0">Try to break my gateway</h3>
          <p className="mt-2 text-sm text-neutral-300 leading-relaxed m-0">
            You play an AI agent with an analyst&apos;s access to a company database. Get mcp-secure-db to change data,
            open an admin-only table, or leak a customer&apos;s email. Open a GitHub issue with your SQL; a bot runs it
            through the real, published gateway and replies with the verdict in about a minute.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={profile.challengeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#64D8C3] px-6 py-3 text-sm font-semibold text-[#090d16] hover:bg-[#80e5d3] transition-colors"
          >
            Send a query <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-neutral-200 hover:border-[#64D8C3]/60 hover:text-white transition-colors"
          >
            See the scoreboard <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
