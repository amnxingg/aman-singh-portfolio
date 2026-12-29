"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);

    const updateActiveSection = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 80) {
        setActiveId("contact");
        return;
      }

      const triggerY = window.innerHeight * 0.32;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0C0B]/88 backdrop-blur-md border-b border-[rgba(243,242,236,0.08)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-6xl px-5 sm:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between"
      >
        {/* Personal Brand */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 text-[#F3F2EC] focus-visible:rounded-md"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#161816] border border-[rgba(243,242,236,0.14)] text-xs font-mono font-medium text-[#F3F2EC] group-hover:border-[#B8F228]/60 transition-colors"
          >
            AS
          </span>
          <span
            className="text-sm sm:text-[15px] font-semibold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {PROFILE.name}
            <span className="text-[#B8F228]">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm transition-colors rounded-md ${
                    isActive
                      ? "text-[#F3F2EC] font-medium"
                      : "text-[#A8A8A0] hover:text-[#F3F2EC]"
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 right-3.5 -bottom-0.5 h-px bg-[#B8F228]"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CV Button & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFileName}
            id="nav-download-cv"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#161816] hover:bg-[#1E221D] border border-[rgba(243,242,236,0.14)] hover:border-[#B8F228]/50 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#F3F2EC] transition-all"
          >
            <Download className="h-3.5 w-3.5 text-[#B8F228]" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(243,242,236,0.12)] bg-[#131513] text-[#F3F2EC] hover:border-[rgba(243,242,236,0.25)] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-b border-[rgba(243,242,236,0.1)] bg-[#0E100E]/98 backdrop-blur-lg"
          >
            <div className="px-5 py-5 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "bg-[#181B18] text-[#F3F2EC] font-medium"
                        : "text-[#A8A8A0] hover:bg-[#141614] hover:text-[#F3F2EC]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B8F228]" aria-hidden="true" />
                    ) : null}
                  </a>
                );
              })}

              <div className="pt-3 mt-3 border-t border-[rgba(243,242,236,0.08)]">
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFileName}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B8F228] px-4 py-2.5 text-sm font-semibold text-[#0B0C0B] hover:bg-[#CDF75A] transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
