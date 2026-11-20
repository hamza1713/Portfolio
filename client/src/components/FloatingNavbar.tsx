import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { Terminal, Menu, X } from "lucide-react";
import { CommandPalette } from "./CommandPalette";

const navItems = [
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "about", label: "Story" },
  { id: "notes", label: "Notes" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export function FloatingNavbar() {
  const [location, setLocation] = useLocation();
  const home = location === "/";
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!home) {
      setActive("");
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -55% 0px" }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [home]);

  useEffect(() => {
    if (!mobileOpen) return;
    mobileNavRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navigateToSection = (id: string) => {
    setMobileOpen(false);
    if (!home) {
      setLocation("/");
      requestAnimationFrame(() => {
        window.history.replaceState(null, "", `/#${id}`);
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 60);
      });
      return;
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", `#${id}`);
      }
    });
  };

  return (
    <header
      className={`fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center
                 px-4 sm:px-5 py-2 backdrop-blur-xl
                 border border-white/15 bg-[#090d16]/90 shadow-[0_12px_36px_rgba(0,0,0,0.65)]
                 w-[calc(100%-1.5rem)] md:w-auto max-w-4xl
                 ${mobileOpen ? "rounded-2xl" : "rounded-full"}
                 transition-[border-radius] duration-200 ease-out`}
    >
      <div className="flex items-center justify-between w-full gap-x-4 lg:gap-x-6">
        {/* Brand prompt */}
        {home ? (
          <a
            href="#top"
            onClick={e => {
              e.preventDefault();
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 group shrink-0"
            aria-label="Hamza Ali — Back to top"
          >
            <span className="relative w-7 h-7 flex items-center justify-center shrink-0 rounded-lg bg-[#64D8C3]/15 border border-[#64D8C3]/30 text-[#64D8C3]">
              <Terminal size={14} aria-hidden="true" />
            </span>
            <span className="font-mono text-xs sm:text-sm text-white font-semibold tracking-tight whitespace-nowrap">
              ha<span className="text-[#64D8C3]">@</span>ai
            </span>
          </a>
        ) : (
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 group shrink-0"
            aria-label="Hamza Ali — Home"
          >
            <span className="relative w-7 h-7 flex items-center justify-center shrink-0 rounded-lg bg-[#64D8C3]/15 border border-[#64D8C3]/30 text-[#64D8C3]">
              <Terminal size={14} aria-hidden="true" />
            </span>
            <span className="font-mono text-xs sm:text-sm text-white font-semibold tracking-tight whitespace-nowrap">
              ha<span className="text-[#64D8C3]">@</span>ai
            </span>
          </Link>
        )}

        {/* Desktop links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center space-x-4 lg:space-x-5 text-[13px] font-medium"
        >
          {navItems.map(item => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={e => {
                  e.preventDefault();
                  navigateToSection(item.id);
                }}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? "text-[#64D8C3] font-semibold"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Unified right controls: exactly ONE CommandPalette across all viewports */}
        <div className="flex items-center gap-2 shrink-0">
          <CommandPalette />
          <a
            href="/#contact"
            onClick={e => {
              e.preventDefault();
              navigateToSection("contact");
            }}
            className="hidden sm:inline-flex items-center justify-center relative z-10 px-3.5 py-1.5 text-xs font-semibold text-[#090d16] bg-[#64D8C3] rounded-full hover:bg-[#80e5d3] shadow-[0_0_18px_rgba(100,216,195,0.35)] transition-colors duration-200 shrink-0 whitespace-nowrap"
          >
            Get in Touch
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] text-neutral-200 hover:text-white hover:border-[#64D8C3]/50 focus-visible:outline-none"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="primary-navigation"
          >
            {mobileOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <nav
          id="primary-navigation"
          ref={mobileNavRef}
          aria-label="Mobile menu"
          className="md:hidden flex flex-col items-stretch w-full pt-3 pb-2 border-t border-white/10 mt-2.5 space-y-1"
        >
          {navItems.map(item => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={e => {
                e.preventDefault();
                navigateToSection(item.id);
              }}
              className="text-neutral-200 hover:text-[#64D8C3] hover:bg-white/[0.04] rounded-xl font-medium text-sm w-full text-center py-2.5 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#contact"
            onClick={e => {
              e.preventDefault();
              navigateToSection("contact");
            }}
            className="w-full text-center py-2.5 text-xs font-bold text-[#090d16] bg-[#64D8C3] rounded-xl mt-2"
          >
            Get in Touch
          </a>
        </nav>
      )}
    </header>
  );
}
