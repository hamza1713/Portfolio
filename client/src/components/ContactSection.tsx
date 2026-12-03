import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile, type ProjectType } from "@shared/portfolio";
import { ProjectInquiryForm } from "./ProjectInquiryForm";

export function ContactSection({ projectType }: { projectType: ProjectType }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 2500);
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <section
      id="contact"
      className="section-wrap deferred-section contact-section scroll-mt-24 border-t border-white/10"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-sm mb-3 flex items-center gap-2 select-none">
            <span className="text-neutral-500">[</span>
            <span className="text-[#64D8C3] font-semibold">07</span>
            <span className="text-neutral-500">//</span>
            <span className="text-neutral-300 uppercase tracking-[0.25em]">
              contact
            </span>
            <span className="text-neutral-500">]</span>
          </p>
          <h2 className="font-display text-3xl md:text-4xl xl:text-[2.6rem] font-bold tracking-tight text-white max-w-2xl">
            Let’s talk about your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#64D8C3] to-[#80E5D3]">
              team or AI system.
            </span>
          </h2>
        </div>
        <p className="font-mono text-xs text-neutral-400 shrink-0">
          Direct email response · Remote (UTC+5)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left: Inquiry Form (3 cols) */}
        <div className="lg:col-span-3">
          <ProjectInquiryForm projectType={projectType} />
        </div>

        {/* Right: Direct Profile & Channels (2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="relative rounded-2xl border border-white/10 overflow-hidden bg-[#0c1220] p-6 shadow-xl">
            <div
              className="absolute top-0 right-0 w-36 h-36 bg-[#64D8C3]/10 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#64D8C3]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                  direct contact
                </span>
              </div>
              <span className="font-mono text-[10px] text-neutral-400 border border-white/10 rounded-full px-2.5 py-0.5">
                Lahore · UTC+5
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-white">
              {profile.name}
            </h3>
            <p className="font-mono text-xs text-[#64D8C3] mt-0.5">
              {profile.shortRole} · Python, FastAPI, React &amp; LLM Systems
            </p>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mt-4">
              Open to full-time AI engineer and agent-security roles at
              startups, AI-native teams and open-source companies (remote
              worldwide or on-site in Lahore), plus selective consulting on
              secure MCP servers, role-aware RAG and evaluation harnesses.
            </p>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] text-neutral-200">
                {profile.availability}
              </span>
            </div>
          </div>

          {/* 1-Click Copy Email Pill */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0c1220] px-4 py-3">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2.5 min-w-0 text-neutral-200 hover:text-white transition-colors"
            >
              <Mail
                size={16}
                className="text-[#64D8C3] shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-xs truncate">{profile.email}</span>
            </a>
            <button
              type="button"
              data-compact=""
              onClick={copyEmail}
              aria-label={
                copyState === "failed" ? "Use the email link" : "Copy email"
              }
              className="px-3 py-1.5 rounded-lg border border-white/10 text-neutral-300 hover:text-[#64D8C3] hover:border-[#64D8C3]/50 transition-colors shrink-0 flex items-center gap-1.5 font-mono text-xs"
            >
              {copyState === "copied" ? (
                <>
                  <Check size={14} className="text-[#64D8C3]" aria-hidden="true" />
                  <span className="text-[#64D8C3]">Copied</span>
                </>
              ) : copyState === "failed" ? (
                <span className="text-amber-300">Use the email link</span>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* LinkedIn & GitHub */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0c1220] px-4 py-3 hover:border-[#64D8C3]/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Linkedin
                  size={16}
                  className="text-neutral-400 group-hover:text-[#64D8C3] transition-colors"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-neutral-200">
                  LinkedIn
                </span>
              </div>
              <ArrowUpRight
                size={14}
                className="text-neutral-500 group-hover:text-[#64D8C3] transition-colors"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0c1220] px-4 py-3 hover:border-[#64D8C3]/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Github
                  size={16}
                  className="text-neutral-400 group-hover:text-[#64D8C3] transition-colors"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-neutral-200">
                  GitHub
                </span>
              </div>
              <ArrowUpRight
                size={14}
                className="text-neutral-500 group-hover:text-[#64D8C3] transition-colors"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Resume Download */}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-mono text-neutral-200 hover:text-white hover:border-[#64D8C3]/50 transition-colors"
          >
            <Download size={14} className="text-[#64D8C3]" aria-hidden="true" />
            Download Resume / CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
