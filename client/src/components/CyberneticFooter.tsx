import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@shared/portfolio";

export function CyberneticFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#090d16] relative z-10 pb-20 sm:pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pr-4 sm:pr-44 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-xs text-neutral-400">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-white font-semibold">{profile.name}</span>
          <span className="text-neutral-600" aria-hidden="true">
            ·
          </span>
          <span>{profile.shortRole}</span>
          <span className="text-neutral-600" aria-hidden="true">
            ·
          </span>
          <span className="text-neutral-400">© {new Date().getFullYear()}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-[#64D8C3] transition-colors inline-flex items-center gap-1.5"
          >
            <Mail size={13} aria-hidden="true" /> Email
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="hover:text-[#64D8C3] transition-colors inline-flex items-center gap-1.5"
          >
            <Download size={13} aria-hidden="true" /> Resume
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hover:text-[#64D8C3] transition-colors inline-flex items-center gap-1.5"
          >
            <Github size={13} aria-hidden="true" /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hover:text-[#64D8C3] transition-colors inline-flex items-center gap-1.5"
          >
            <Linkedin size={13} aria-hidden="true" /> LinkedIn
          </a>
          <a
            href="#top"
            onClick={e => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="hover:text-white transition-colors inline-flex items-center gap-0.5"
          >
            Top <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
