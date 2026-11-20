import { getProject, profile, projects } from "./portfolio";

export const publicRoutes = ["/", ...projects.map(p => `/projects/${p.slug}`)];

export function getPageMetadata(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const project = getProject(path.split("/")[2] ?? "");
  if (project && path === `/projects/${project.slug}`)
    return {
      title: `${project.title} — ${profile.name} · AI Engineer (Full-Stack)`,
      description: project.description,
      image: `/assets/projects/${project.slug}-share.jpg`,
      path,
      noindex: false,
    };
  if (path === "/")
    return {
      title: `${profile.name} — AI Engineer (Full-Stack) · Python, FastAPI, React & LLM Systems`,
      description:
        "Full-stack engineer focused on production AI systems: FastAPI backends, React frontends, 3-layer RBAC RAG, CrewAI Flows agents, MCP servers, 780+ automated tests, and Docker deployment.",
      image: "/assets/og-image.jpg",
      path,
      noindex: false,
    };
  return {
    title: `${path === "/admin" ? "Owner dashboard" : path === "/thank-you" ? "Inquiry received" : "Page not found"} — ${profile.name}`,
    description: "Hamza Ali — AI Engineer (Full-Stack) portfolio.",
    image: "/assets/og-image.jpg",
    path,
    noindex: true,
  };
}
