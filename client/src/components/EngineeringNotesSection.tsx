import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";
import { engineeringNotes } from "@shared/portfolio";

export function EngineeringNotesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    engineeringNotes[0]?.id ?? null
  );

  return (
    <section
      id="notes"
      className="section-wrap deferred-section scroll-mt-24 border-t border-white/10"
    >
      <div className="section-heading">
        <p className="font-mono text-sm mb-3 flex items-center gap-2 select-none">
          <span className="text-neutral-500">[</span>
          <span className="text-[#64D8C3] font-semibold">04</span>
          <span className="text-neutral-500">//</span>
          <span className="text-neutral-300 uppercase tracking-[0.25em]">
            engineering notes
          </span>
          <span className="text-neutral-500">]</span>
        </p>
        <h2 className="font-display text-3xl md:text-4xl xl:text-[2.6rem] font-bold tracking-tight text-white max-w-3xl">
          How I think about{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#64D8C3] to-[#80E5D3]">
            failure modes &amp; trade-offs.
          </span>
        </h2>
        <p className="section-description max-w-2xl text-neutral-400">
          Short architectural notes written directly from production trade-offs
          encountered while building mcp-secure-db, FinSight, AI Code Review
          Agent, and Factscope AI.
        </p>
      </div>

      <div className="mt-8 space-y-4">
        {engineeringNotes.map((note, idx) => {
          const isOpen = expandedId === note.id;
          return (
            <article
              key={note.id}
              className={`rounded-3xl border transition-colors ${
                isOpen
                  ? "border-[#64D8C3]/45 bg-[#0c1220]"
                  : "border-white/10 bg-[#0c1220]/70 hover:border-white/25"
              }`}
            >
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="text-[#64D8C3] bg-[#64D8C3]/10 border border-[#64D8C3]/30 px-2.5 py-0.5 rounded-full">
                      Note 0{idx + 1}
                    </span>
                    <span className="text-neutral-300 bg-white/[0.04] border border-white/10 px-2.5 py-0.5 rounded-full">
                      {note.projectName}
                    </span>
                    <span className="text-neutral-400 inline-flex items-center gap-1">
                      <BookOpen size={12} aria-hidden="true" />
                      {note.readTime}
                    </span>
                  </div>

                  <button
                    type="button"
                    data-compact=""
                    aria-expanded={isOpen}
                    aria-controls={`note-panel-${note.id}`}
                    onClick={() => setExpandedId(isOpen ? null : note.id)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#64D8C3] hover:text-white px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] transition-colors"
                  >
                    <span>{isOpen ? "Collapse note" : "Read full note"}</span>
                    {isOpen ? (
                      <ChevronUp size={14} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={14} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                  {note.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-300 leading-relaxed max-w-3xl">
                  {note.thesis}
                </p>

                {isOpen && (
                  <div
                    id={`note-panel-${note.id}`}
                    className="mt-5 pt-5 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6"
                  >
                    <div className="lg:col-span-7 space-y-3 text-sm text-neutral-300 leading-relaxed">
                      {note.body.map(para => (
                        <p key={para.slice(0, 24)} className="m-0">
                          {para}
                        </p>
                      ))}
                    </div>

                    <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#090d16] p-5 flex flex-col justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#64D8C3] mb-3">
                          Key Engineering Takeaways
                        </p>
                        <ul className="space-y-2.5">
                          {note.takeaways.map(point => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs text-neutral-200 leading-relaxed"
                            >
                              <CheckCircle2
                                size={14}
                                className="text-[#64D8C3] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        href={`/projects/${note.projectSlug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#64D8C3] hover:underline pt-3 border-t border-white/10"
                      >
                        Inspect full {note.projectName} case study
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
