import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useLocation } from "wouter";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Calculator,
  Download,
  FileText,
  Github,
  Linkedin,
  MessageSquare,
  Search,
  Server,
  ShieldCheck,
  Target,
  User,
  Workflow,
  X,
} from "lucide-react";
import { profile } from "@shared/portfolio";

export type LabTabKey = "explorer" | "estimator" | "mcp" | "evals";

export function dispatchOpenLabTab(tab: LabTabKey) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem("portfolio:pending-lab-tab", tab);
  window.dispatchEvent(
    new CustomEvent("portfolio:open-lab-tab", { detail: { tab } })
  );
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(prev => !prev);
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", `#${id}`);
      return true;
    }
    return false;
  };

  const handleNavigate = (pathOrAnchor: string, labTab?: LabTabKey) => {
    setOpen(false);
    if (labTab) {
      dispatchOpenLabTab(labTab);
    }
    if (pathOrAnchor.startsWith("/")) {
      setLocation(pathOrAnchor);
      return;
    }
    if (pathOrAnchor.startsWith("#")) {
      const targetId = labTab ? "lab" : pathOrAnchor.slice(1);
      if (location === "/" && scrollToId(targetId)) {
        return;
      }
      setLocation("/");
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (labTab) dispatchOpenLabTab(labTab);
          scrollToId(targetId);
        }, 80);
      });
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="cmd-palette-trigger"
        aria-label="Open command palette (Ctrl+K or Cmd+K)"
        title="Quick jump (Ctrl+K or Cmd+K)"
      >
        <Search size={13} className="text-neutral-400" aria-hidden="true" />
        <span className="cmd-trigger-text font-mono text-[11px] text-neutral-400">
          Search
        </span>
        <kbd className="cmd-kbd">⌘K</kbd>
      </button>
    );
  }

  return (
    <div className="cmd-overlay" onClick={() => setOpen(false)}>
      <div
        className="cmd-dialog"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
      >
        <Command className="cmd-root">
          <div className="cmd-input-wrap">
            <Search size={17} className="cmd-search-icon" aria-hidden="true" />
            <Command.Input
              placeholder="Jump to case studies, systems lab, story, or resume..."
              className="cmd-input"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cmd-close-btn"
              aria-label="Close command palette"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <Command.List className="cmd-list">
            <Command.Empty className="cmd-empty">
              No results found.
            </Command.Empty>

            <Command.Group heading="Flagship Case Studies">
              <Command.Item
                onSelect={() => handleNavigate("/projects/mcp-secure-db")}
                className="cmd-item"
              >
                <ShieldCheck size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">mcp-secure-db</span>
                  <span className="cmd-item-desc">
                    Agent &amp; MCP security gateway · 6 layers · 547 tests
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() =>
                  handleNavigate("/projects/ai-code-review-agent")
                }
                className="cmd-item"
              >
                <Server size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">
                    AI Code Review Agent v3.0
                  </span>
                  <span className="cmd-item-desc">
                    Deterministic AST, 8 MCP tools &amp; fail-closed SARIF 2.1.0
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => handleNavigate("/projects/finsight")}
                className="cmd-item"
              >
                <Workflow size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">FinSight</span>
                  <span className="cmd-item-desc">
                    3-Layer RBAC Enterprise RAG + DuckDB SQL Sandbox
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => handleNavigate("/projects/factscope-ai")}
                className="cmd-item"
              >
                <BookOpen size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">Factscope AI</span>
                  <span className="cmd-item-desc">
                    Claim Verification, Google Search Grounding &amp; Electron 36
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Interactive Systems Lab">
              <Command.Item
                onSelect={() => handleNavigate("#lab", "explorer")}
                className="cmd-item"
              >
                <Workflow size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">
                    Workflow Explorer
                  </span>
                  <span className="cmd-item-desc">
                    Step-by-step security boundary &amp; fallback scenarios
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => handleNavigate("#roi-estimator", "estimator")}
                className="cmd-item"
              >
                <Calculator size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">
                    AI Token &amp; Cost Estimator
                  </span>
                  <span className="cmd-item-desc">
                    Model infrastructure spend, latency &amp; caching savings
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => handleNavigate("#mcp-lab", "mcp")}
                className="cmd-item"
              >
                <Server size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">
                    MCP Protocol Inspector (8 Tools)
                  </span>
                  <span className="cmd-item-desc">
                    JSON-RPC 2.0 schemas &amp; Claude Code / Cursor tool payloads
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => handleNavigate("#evals-matrix", "evals")}
                className="cmd-item"
              >
                <Target size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">
                    Benchmark &amp; Evals Matrix
                  </span>
                  <span className="cmd-item-desc">
                    RAGAS answer relevancy, synthetic regression &amp; RBAC scores
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Story, Notes & Actions">
              <Command.Item
                onSelect={() => handleNavigate("#about")}
                className="cmd-item"
              >
                <User size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">
                    Story, ATS AI Lab &amp; Credentials
                  </span>
                  <span className="cmd-item-desc">
                    Background, 1M-record telemetry internship &amp; certifications
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => handleNavigate("#notes")}
                className="cmd-item"
              >
                <FileText size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">Engineering Notes</span>
                  <span className="cmd-item-desc">
                    How I design RBAC boundaries, deterministic review &amp; failovers
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => handleNavigate("#stack")}
                className="cmd-item"
              >
                <Boxes size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">Verified Tech Stack</span>
                  <span className="cmd-item-desc">
                    16 production tools verified across repositories &amp; ATS AI Lab
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => handleNavigate("#contact")}
                className="cmd-item"
              >
                <MessageSquare size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">
                    Discuss a Role or Project
                  </span>
                  <span className="cmd-item-desc">
                    Full-time GenAI engineering roles or technical consulting
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setOpen(false);
                  window.open(profile.resume, "_blank");
                }}
                className="cmd-item"
              >
                <Download size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">Download Resume (PDF)</span>
                  <span className="cmd-item-desc">
                    Hamza Ali — GenAI Application &amp; AI Systems Engineer
                  </span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setOpen(false);
                  window.open(profile.github, "_blank");
                }}
                className="cmd-item"
              >
                <Github size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">GitHub Profile</span>
                  <span className="cmd-item-desc">{profile.github}</span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>

              <Command.Item
                onSelect={() => {
                  setOpen(false);
                  window.open(profile.linkedin, "_blank");
                }}
                className="cmd-item"
              >
                <Linkedin size={16} aria-hidden="true" />
                <div className="cmd-item-info">
                  <span className="cmd-item-title">LinkedIn Profile</span>
                  <span className="cmd-item-desc">Connect with Hamza Ali</span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" />
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="cmd-footer">
            <span>
              Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate
            </span>
            <span>
              <kbd>Enter</kbd> to select
            </span>
            <span>
              <kbd>Esc</kbd> to close
            </span>
          </div>
        </Command>
      </div>
    </div>
  );
}
