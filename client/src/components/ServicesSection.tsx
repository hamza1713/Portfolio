import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Check,
  Database,
  Download,
  Zap,
} from "lucide-react";
import { profile, services, type ProjectType } from "@shared/portfolio";

const ICONS = [Database, Bot, Zap];

export function ServicesSection({
  onSelectService,
}: {
  onSelectService: (type: ProjectType) => void;
}) {
  return (
    <section
      id="services"
      className="section-wrap deferred-section services-section scroll-mt-24 border-t border-white/10"
    >
      <div className="section-heading">
        <p className="font-mono text-sm mb-3 flex items-center gap-2 select-none">
          <span className="text-neutral-500">[</span>
          <span className="text-[#64D8C3] font-semibold">06</span>
          <span className="text-neutral-500">//</span>
          <span className="text-neutral-300 uppercase tracking-[0.25em]">
            collaboration
          </span>
          <span className="text-neutral-500">]</span>
        </p>
        <h2 className="font-display text-3xl md:text-4xl xl:text-[2.6rem] font-bold tracking-tight text-white max-w-3xl">
          Open to AI Engineer roles{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#64D8C3] to-[#80E5D3]">
            &amp; selective advisory.
          </span>
        </h2>
        <p className="section-description max-w-2xl text-neutral-400">
          Looking for an AI Engineer role (AI agents, RAG, MCP), including
          Applied AI, LLM, AI Agent and Forward Deployed Engineer roles, at
          startups, AI-native teams, open-source companies and product teams
          in Pakistan — plus selective architecture &amp; evaluation work.
        </p>
      </div>

      {/* Primary Track: Full-Time AI Engineering */}
      <div className="mt-8 rounded-3xl border border-[#64D8C3]/40 bg-gradient-to-r from-[#0c1220] via-[#0f172a] to-[#64D8C3]/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#64D8C3] bg-[#64D8C3]/10 border border-[#64D8C3]/30 px-3 py-1 rounded-full mb-3">
            <Briefcase size={13} aria-hidden="true" /> Primary Focus · Full-Time
            AI Engineering Roles
          </div>
          <h3 className="font-display text-2xl font-bold text-white">
            Putting AI agents on real company data?
          </h3>
          <p className="mt-2 text-sm text-neutral-300 leading-relaxed m-0">
            I build the whole slice — TypeScript/FastAPI backends, React
            UIs, secure MCP servers, role-aware RAG + text-to-SQL, deterministic
            guardrails before any model runs, and 1,300+ automated tests — for
            startups, AI-native teams and open-source companies. Remote
            worldwide (UTC+5) or on-site in Lahore.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => onSelectService("Full-time GenAI / AI Systems role")}
            className="inline-flex items-center gap-2 rounded-full bg-[#64D8C3] px-5 py-3 text-sm font-semibold text-[#090d16] hover:bg-[#80e5d3] transition-colors"
          >
            Discuss a Role <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white hover:border-[#64D8C3]/60 transition-colors"
          >
            <Download size={15} className="text-[#64D8C3]" aria-hidden="true" />
            Resume (PDF)
          </a>
        </div>
      </div>

      {/* Secondary Track: Selective Technical Consulting */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
        {services.map((service, i) => {
          const IconComponent = ICONS[i] ?? Database;
          return (
            <article
              key={service.title}
              className="group relative rounded-3xl border border-white/10 bg-[#0c1220] p-6 h-full flex flex-col justify-between transition-colors duration-200 hover:border-[#64D8C3]/50"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl border border-[#64D8C3]/30 bg-[#64D8C3]/10 flex items-center justify-center text-[#64D8C3]">
                    <IconComponent size={20} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 border border-white/10 px-2.5 py-1 rounded-full">
                    Advisory 0{i + 1}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-neutral-300 leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {service.bullets.map(item => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-neutral-200"
                    >
                      <Check
                        size={15}
                        className="text-[#64D8C3] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="font-mono text-[11px] text-neutral-400 mb-3">
                  Deliverable: {service.deliverable}
                </p>
                <a
                  href="#contact"
                  onClick={() => onSelectService(service.projectType)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#64D8C3] hover:text-[#090d16] hover:border-[#64D8C3] transition-colors duration-200"
                >
                  Discuss this engagement{" "}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
