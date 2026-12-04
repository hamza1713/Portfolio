import { lazy, Suspense, useEffect, useState } from "react";
import { Calculator, Server, Target, Workflow } from "lucide-react";
import {
  projects,
  services,
  type ProjectType,
} from "@shared/portfolio";
import { PortfolioShell } from "@/components/PortfolioShell";
import { HeroSection } from "@/components/HeroSection";
import { WhatIDoSection } from "@/components/WhatIDoSection";
import { ProjectWorkSection } from "@/components/ProjectWorkSection";
import { SystemExplorer } from "@/components/SystemExplorer";
import { StoryExperienceSection } from "@/components/StoryExperienceSection";
import { EngineeringNotesSection } from "@/components/EngineeringNotesSection";
import { TechStack } from "@/components/TechStack";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactSection } from "@/components/ContactSection";
import type { LabTabKey } from "@/components/CommandPalette";

const AIEstimator = lazy(() =>
  import("@/components/AIEstimator").then(m => ({ default: m.AIEstimator }))
);
const MCPInspector = lazy(() =>
  import("@/components/MCPInspector").then(m => ({ default: m.MCPInspector }))
);
const BenchmarkMatrix = lazy(() =>
  import("@/components/BenchmarkMatrix").then(m => ({
    default: m.BenchmarkMatrix,
  }))
);

function hashToLabTab(hash: string): LabTabKey | null {
  switch (hash) {
    case "#roi-estimator":
      return "estimator";
    case "#mcp-lab":
      return "mcp";
    case "#evals-matrix":
      return "evals";
    default:
      return null;
  }
}

function SystemsLabSection() {
  const [labMode, setLabMode] = useState<LabTabKey>("explorer");

  useEffect(() => {
    const applyPendingOrHash = () => {
      const pending = window.sessionStorage.getItem(
        "portfolio:pending-lab-tab"
      ) as LabTabKey | null;
      if (pending) {
        window.sessionStorage.removeItem("portfolio:pending-lab-tab");
        setLabMode(pending);
        return;
      }
      const fromHash = hashToLabTab(window.location.hash);
      if (fromHash) setLabMode(fromHash);
    };

    applyPendingOrHash();

    const onOpenLabTab = (event: Event) => {
      const custom = event as CustomEvent<{ tab?: LabTabKey }>;
      if (custom.detail?.tab) {
        window.sessionStorage.removeItem("portfolio:pending-lab-tab");
        setLabMode(custom.detail.tab);
      }
    };

    window.addEventListener("portfolio:open-lab-tab", onOpenLabTab);
    window.addEventListener("hashchange", applyPendingOrHash);
    return () => {
      window.removeEventListener("portfolio:open-lab-tab", onOpenLabTab);
      window.removeEventListener("hashchange", applyPendingOrHash);
    };
  }, []);

  return (
    <section
      id="lab"
      className="section-wrap deferred-section lab-section scroll-mt-24 border-t border-white/10"
    >
      <div className="section-heading">
        <p className="font-mono text-sm mb-3 flex items-center gap-2 select-none">
          <span className="text-neutral-500">[</span>
          <span className="text-[#64D8C3] font-semibold">02</span>
          <span className="text-neutral-500">//</span>
          <span className="text-neutral-300 uppercase tracking-[0.25em]">
            systems lab
          </span>
          <span className="text-neutral-500">]</span>
        </p>
        <h2 className="font-display text-3xl md:text-4xl xl:text-[2.6rem] font-bold tracking-tight text-white max-w-3xl">
          Inspect the architecture, protocols,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#64D8C3] to-[#80E5D3]">
            evals &amp; token economics.
          </span>
        </h2>
        <p className="section-description max-w-2xl text-neutral-400">
          Step through authorization boundaries and fallback states, inspect all
          8 MCP JSON-RPC tool schemas, review scoped repository benchmarks, and
          model LLM caching costs.
        </p>
      </div>

      <div
        className="lab-mode-switcher mt-6"
        role="tablist"
        aria-label="Systems Lab Modes"
      >
        <button
          type="button"
          role="tab"
          aria-selected={labMode === "explorer"}
          onClick={() => setLabMode("explorer")}
          className={`lab-tab-btn ${labMode === "explorer" ? "lab-tab-btn--active" : ""}`}
        >
          <Workflow size={15} aria-hidden="true" />
          <span>Workflow Explorer</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={labMode === "estimator"}
          onClick={() => setLabMode("estimator")}
          className={`lab-tab-btn ${labMode === "estimator" ? "lab-tab-btn--active" : ""}`}
        >
          <Calculator size={15} aria-hidden="true" />
          <span>Token &amp; Cost Estimator</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={labMode === "mcp"}
          onClick={() => setLabMode("mcp")}
          className={`lab-tab-btn ${labMode === "mcp" ? "lab-tab-btn--active" : ""}`}
        >
          <Server size={15} aria-hidden="true" />
          <span>MCP Protocol Inspector</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={labMode === "evals"}
          onClick={() => setLabMode("evals")}
          className={`lab-tab-btn ${labMode === "evals" ? "lab-tab-btn--active" : ""}`}
        >
          <Target size={15} aria-hidden="true" />
          <span>Benchmark &amp; Evals Matrix</span>
        </button>
      </div>

      <div className="lab-content-panel mt-6">
        {labMode === "explorer" && <SystemExplorer />}
        {labMode !== "explorer" && (
          <Suspense
            fallback={
              <div
                className="rounded-2xl border border-white/10 bg-[#0c1220] p-10 text-center font-mono text-xs text-neutral-400"
                role="status"
              >
                Loading interactive module…
              </div>
            }
          >
            {labMode === "estimator" && <AIEstimator />}
            {labMode === "mcp" && <MCPInspector />}
            {labMode === "evals" && <BenchmarkMatrix />}
          </Suspense>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  const [projectType, setProjectType] = useState<ProjectType>(
    "Full-time GenAI / AI Systems role"
  );

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get(
      "service"
    );
    if (!requested) return;
    if (requested === "role") {
      setProjectType("Full-time GenAI / AI Systems role");
      return;
    }
    const project = projects.find(item => item.slug === requested);
    const service = services.find(item => item.projectType === requested);
    if (project || service) setProjectType((project ?? service)!.projectType);
  }, []);

  return (
    <PortfolioShell>
      {/* Hero: Clear Human Positioning + Engineering Proof Card */}
      <HeroSection />

      {/* What I do: Build / Make it safe / Prove it + live challenge */}
      <WhatIDoSection />

      {/* 01 // Flagship Engineering Work */}
      <ProjectWorkSection />

      {/* 02 // Interactive Systems Lab */}
      <SystemsLabSection />

      {/* 03 // Story, ATS AI Lab Experience & Credentials */}
      <StoryExperienceSection />

      {/* 04 // Engineering Notes (How I Think) */}
      <EngineeringNotesSection />

      {/* 05 // Verified Production Stack (16 Tools) */}
      <TechStack />

      {/* 06 // Collaboration: Full-Time Primary + Selective Advisory */}
      <ServicesSection onSelectService={setProjectType} />

      {/* 07 // Contact */}
      <ContactSection projectType={projectType} />
    </PortfolioShell>
  );
}
