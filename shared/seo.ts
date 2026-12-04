import { getProject, profile, projects } from "./portfolio";

export const publicRoutes = ["/", ...projects.map(p => `/projects/${p.slug}`)];

export function getPageMetadata(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const project = getProject(path.split("/")[2] ?? "");
  if (project && path === `/projects/${project.slug}`)
    return {
      title: `${project.title} — ${profile.name} · AI Engineer, AI Agents, RAG & MCP`,
      description: project.description,
      image: `/assets/projects/${project.slug}-share.jpg`,
      path,
      noindex: false,
    };
  if (path === "/")
    return {
      title: `${profile.name} — AI Engineer · AI Agents, RAG & MCP`,
      description:
        "AI engineer building guardrails that let AI agents work safely on real company data: secure MCP servers, role-aware RAG and text-to-SQL, and deterministic checks proven by 1,300+ automated tests.",
      image: "/assets/og-image.jpg",
      path,
      noindex: false,
    };
  return {
    title: `${path === "/admin" ? "Owner dashboard" : path === "/thank-you" ? "Inquiry received" : "Page not found"} — ${profile.name}`,
    description: "Hamza Ali — AI Engineer (AI Agents, RAG & MCP) portfolio.",
    image: "/assets/og-image.jpg",
    path,
    noindex: true,
  };
}
