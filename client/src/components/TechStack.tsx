import { useMemo, useState } from "react";
import { Link } from "wouter";
import {
  ArrowUpRight,
  Boxes,
  Cloud,
  Cpu,
  Database,
  Search,
  Sparkles,
} from "lucide-react";
import {
  TECH_CATEGORIES,
  TECH_STACK,
  type TechCategory,
} from "@shared/techStack";
import { TechLogo } from "./TechLogos";

export function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTech = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TECH_STACK.filter(item => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesQuery =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="stack"
      className="section-wrap deferred-section tech-stack-section scroll-mt-24 border-t border-white/10"
    >
      <div className="section-heading">
        <p className="font-mono text-sm mb-3 flex items-center gap-2 select-none">
          <span className="text-neutral-500">[</span>
          <span className="text-[#64D8C3] font-semibold">05</span>
          <span className="text-neutral-500">//</span>
          <span className="text-neutral-300 uppercase tracking-[0.25em]">
            verified stack
          </span>
          <span className="text-neutral-500">]</span>
        </p>
        <h2 className="font-display text-3xl md:text-4xl xl:text-[2.6rem] font-bold tracking-tight text-white max-w-3xl">
          Tools proven directly inside{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#64D8C3] to-[#80E5D3]">
            shipped repositories.
          </span>
        </h2>
        <p className="section-description max-w-2xl text-neutral-400">
          Every framework, database, and security layer listed below maps to
          real code in FinSight, AI Code Review Agent, Factscope AI, or ATS AI
          Lab — zero resume filler.
        </p>
      </div>

      <div className="tech-controls">
        <div
          className="tech-categories"
          role="tablist"
          aria-label="Technology categories"
        >
          {TECH_CATEGORIES.map(cat => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat.id)}
                className={`tech-cat-btn ${isSelected ? "tech-cat-btn--active" : ""}`}
              >
                {cat.id === "ai-agents" && (
                  <Sparkles size={14} aria-hidden="true" />
                )}
                {cat.id === "data-retrieval" && (
                  <Database size={14} aria-hidden="true" />
                )}
                {cat.id === "frameworks" && (
                  <Cpu size={14} aria-hidden="true" />
                )}
                {cat.id === "cloud-devops" && (
                  <Cloud size={14} aria-hidden="true" />
                )}
                {cat.id === "all" && <Boxes size={14} aria-hidden="true" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="tech-search-wrap">
          <Search size={15} className="tech-search-icon" aria-hidden="true" />
          <input
            type="text"
            placeholder="Filter verified tools (e.g. DuckDB, MCP, Redis)..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="tech-search-input"
            aria-label="Filter technologies by name or description"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="tech-clear-btn"
              aria-label="Clear filter"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {filteredTech.length === 0 ? (
        <div className="tech-empty-state">
          <p>No tools matched &ldquo;{searchQuery}&rdquo; in this category.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="button button--outline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6">
          {filteredTech.map(tech => (
            <article
              key={tech.id}
              className="rounded-2xl border border-white/10 bg-[#0c1220] p-4 flex flex-col justify-between gap-3 hover:border-[#64D8C3]/45 transition-colors"
            >
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                    <TechLogo id={tech.id} size={22} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-white leading-tight truncate">
                      {tech.name}
                    </h3>
                    <span className="font-mono text-[10px] text-[#64D8C3] block mt-0.5 truncate">
                      {tech.role}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed m-0">
                  {tech.description}
                </p>
              </div>

              {tech.projects && tech.projects.length > 0 && (
                <div className="pt-2.5 border-t border-white/10 flex flex-wrap gap-1.5">
                  {tech.projects.map(p => (
                    <Link
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      className="inline-flex items-center gap-0.5 font-mono text-[10px] text-neutral-300 hover:text-[#64D8C3] bg-white/[0.03] border border-white/10 px-2 py-0.5 rounded-full transition-colors"
                    >
                      <span>{p.name}</span>
                      <ArrowUpRight size={10} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
