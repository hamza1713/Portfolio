import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { useLocation } from "wouter";
import { FloatingNavbar } from "./FloatingNavbar";
import { CyberneticFooter } from "./CyberneticFooter";

const Assistant = lazy(() =>
  import("./PortfolioAssistant").then(m => ({ default: m.PortfolioAssistant }))
);

export function SectionHeading({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span>{number}</span> / {label}
      </p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    requestAnimationFrame(() => {
      if (id) document.getElementById(id)?.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
  }, [location]);

  return (
    <div className="site-shell min-h-screen flex flex-col bg-[#0b1120] text-[#f3f6fb]">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <FloatingNavbar />
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>
      <CyberneticFooter />
      {mounted && (
        <Suspense fallback={null}>
          <Assistant />
        </Suspense>
      )}
    </div>
  );
}
