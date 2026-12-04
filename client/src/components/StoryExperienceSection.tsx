import {
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { Link } from "wouter";
import {
  certifications,
  experienceTimeline,
  journey,
  profile,
} from "@shared/portfolio";

export function StoryExperienceSection() {
  return (
    <section
      id="about"
      className="section-wrap deferred-section scroll-mt-24 border-t border-white/10"
    >
      <div className="section-heading">
        <p className="font-mono text-sm mb-3 flex items-center gap-2 select-none">
          <span className="text-neutral-500">[</span>
          <span className="text-[#64D8C3] font-semibold">03</span>
          <span className="text-neutral-500">//</span>
          <span className="text-neutral-300 uppercase tracking-[0.25em]">
            story &amp; experience
          </span>
          <span className="text-neutral-500">]</span>
        </p>
        <h2 className="font-display text-3xl md:text-4xl xl:text-[2.6rem] font-bold tracking-tight text-white max-w-3xl">
          Each project answered{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#64D8C3] to-[#80E5D3]">
            the question the last one raised.
          </span>
        </h2>
      </div>

      {/* Journey: how each project led to the next */}
      <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 list-none p-0">
        {journey.map((step, i) => {
          const last = i === journey.length - 1;
          const body = (
            <>
              <p className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${last ? "text-[#7cc4ff]" : "text-[#64D8C3]"}`}>
                {step.when}
              </p>
              <p className="font-display text-base font-bold text-white mt-1">{step.title}</p>
              <p className="text-sm text-neutral-400 mt-2 mb-0">{step.question}</p>
              <p className={`text-sm font-semibold mt-0.5 mb-0 ${last ? "text-[#9cc9ff]" : "text-[#7ee2b8]"}`}>{step.answer}</p>
            </>
          );
          const cls = `block h-full rounded-2xl border p-4 transition-colors ${last ? "border-[#7cc4ff]/60 bg-[#0b1a2e]" : "border-white/10 bg-[#0c1220]"} ${step.slug ? "hover:border-[#64D8C3]/60" : ""}`;
          return (
            <li key={step.title}>
              {step.slug ? <Link href={`/projects/${step.slug}`} className={cls}>{body}</Link> : <div className={cls}>{body}</div>}
            </li>
          );
        })}
      </ol>

      {/* Split: Personal Philosophy & Story + Experience Timeline */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Authentic Story & Engineering Standard */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0c1220] p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#64D8C3]">
                The Engineer Behind the Systems
              </p>
              <h3 className="font-display text-xl font-bold text-white mt-0.5">
                {profile.name}
              </h3>
            </div>
            <span className="font-mono text-[11px] text-neutral-300 border border-white/10 bg-white/[0.03] px-2.5 py-1 rounded-full">
              AI Engineer
            </span>
          </div>

          <div className="space-y-4 text-sm text-neutral-300 leading-relaxed">
            {profile.storyParagraphs.map(paragraph => (
              <p key={paragraph.slice(0, 32)} className="m-0">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-2xl border border-[#64D8C3]/25 bg-[#64D8C3]/[0.05] p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#64D8C3] mb-1.5 flex items-center gap-1.5">
              <ShieldCheck size={14} aria-hidden="true" /> Engineering Standard
            </p>
            <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed m-0">
              Every system ships with clear access boundaries, reproducible
              Docker Compose packaging, automated regression tests (547, 750+
              &amp; 90), and honest measurement of where models fail.
            </p>
          </div>

          <div className="pt-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 rounded-full border border-[#64D8C3]/40 bg-[#64D8C3]/10 px-4 py-2 text-xs font-mono font-semibold text-[#64D8C3] hover:bg-[#64D8C3] hover:text-[#090d16] transition-colors"
            >
              <Download size={14} aria-hidden="true" />
              Download Full Resume (PDF)
            </a>
          </div>
        </div>

        {/* Right: Independent AI Engineer -> ATS AI Lab -> Education */}
        <div className="lg:col-span-7 space-y-5">
          {experienceTimeline.map((item, idx) => (
            <article
              key={item.id}
              className={`rounded-3xl border p-6 sm:p-7 transition-colors ${
                idx === 0
                  ? "border-[#64D8C3]/40 bg-[#64D8C3]/[0.04]"
                  : "border-white/10 bg-[#0c1220]"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${
                      item.type === "industry"
                        ? "border-[#64D8C3]/40 bg-[#64D8C3]/15 text-[#64D8C3]"
                        : "border-white/15 bg-white/[0.04] text-neutral-200"
                    }`}
                  >
                    {item.type === "industry" ? (
                      <Briefcase size={18} aria-hidden="true" />
                    ) : (
                      <GraduationCap size={18} aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {item.role}
                    </h3>
                    <p className="font-mono text-xs text-[#64D8C3] mt-0.5 m-0">
                      {item.organization}
                    </p>
                  </div>
                </div>
                <div className="text-left sm:text-right font-mono text-[11px] text-neutral-400">
                  <span className="block text-neutral-200 font-medium">
                    {item.period}
                  </span>
                  <span>{item.location}</span>
                </div>
              </div>

              <p className="text-sm text-neutral-300 leading-relaxed mb-4">
                {item.summary}
              </p>

              <ul className="space-y-2 mb-4">
                {item.highlights.map(point => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs sm:text-sm text-neutral-200 leading-relaxed"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-[#64D8C3] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                {item.tags.map(tag => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] text-neutral-300 border border-white/10 bg-white/[0.03] px-2.5 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 4 Verified Certifications Row */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {certifications.map(cert => (
          <div
            key={cert.code}
            className="rounded-2xl border border-white/10 bg-[#0c1220] p-5 flex flex-col justify-between gap-3 hover:border-[#64D8C3]/40 transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="w-9 h-9 rounded-lg border border-[#64D8C3]/30 bg-[#64D8C3]/10 text-[#64D8C3] flex items-center justify-center shrink-0">
                <Award size={18} aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] text-neutral-400 border border-white/10 px-2.5 py-0.5 rounded-full">
                {cert.date}
              </span>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#64D8C3] m-0">
                {cert.issuer}
              </p>
              <h3 className="font-display text-sm font-bold text-white mt-1">
                {cert.title}
              </h3>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed m-0">
                {cert.focus}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
