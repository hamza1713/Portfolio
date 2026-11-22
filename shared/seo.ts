import { getProject, profile, projects } from "./portfolio";

export const publicRoutes = ["/", ...projects.map(p => `/projects/${p.slug}`)];

export function getPageMetadata(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const project = getProject(path.split("/")[2] ?? "");
  if (project && path === `/projects/${project.slug}`)
    return {
      title: `${project.title} — ${profile.name} · Full-Stack AI & LLM Systems Engineer`,
      description: project.description,
      image: `/assets/projects/${project.slug}-share.jpg`,
      path,
      noindex: false,
    };
  if (path === "/")
    return {
      title: `${profile.name} — Full-Stack AI & LLM Systems Engineer · Multi-Agent Workflows, Enterprise RAG & MCP`,
      description:
        "Full-stack AI & LLM systems engineer building production Python, FastAPI, React, hybrid RBAC RAG, CrewAI Flows multi-agent systems, and MCP servers.",
      image: "/assets/og-image.jpg",
      path,
      noindex: false,
    };
  return {
    title: `${path === "/admin" ? "Owner dashboard" : path === "/thank-you" ? "Inquiry received" : "Page not found"} — ${profile.name}`,
    description: "Hamza Ali — Full-Stack AI & LLM Systems Engineer portfolio.",
    image: "/assets/og-image.jpg",
    path,
    noindex: true,
  };
}
