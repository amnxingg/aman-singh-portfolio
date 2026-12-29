"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

const DOSSIER_ITEMS = [
  {
    label: "Education",
    primary: "Lovely Professional University",
    secondary: "BTech CSE · Aug' 24 – Present · CGPA 7.10",
  },
  {
    label: "Primary Focus",
    primary: "AI / ML & Full-Stack Web",
    secondary: "PyTorch, ResNet-50, FastAPI, Flask, React",
  },
  {
    label: "Core Languages",
    primary: "C++, Python, C, Java, SQL",
    secondary: "DSA in C++ · MIE Gurukul Summer Training",
  },
  {
    label: "Featured Build",
    primary: "OCT AI Diagnosis Platform",
    secondary: "Sub-200ms CPU inference · Grad-CAM + Docker",
  },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 border-b border-[rgba(243,242,236,0.07)] overflow-hidden"
    >
      {/* Subtle organic radial atmosphere — restrained, charcoal-warmth only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#B8F228]/[0.045] blur-[110px]"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Typographic Hero */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-3 mb-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8F228]">
                {PROFILE.name}
              </span>
              <span className="h-3 w-px bg-[rgba(243,242,236,0.18)]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.06em] text-[#A8A8A0]">
                {PROFILE.role}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.06] text-[#F3F2EC]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {PROFILE.headline}
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-6 text-base sm:text-lg text-[#A8A8A0] leading-[1.7] max-w-2xl"
            >
              {PROFILE.subheadline}
            </motion.p>

            {/* Primary CTA Bar */}
            <motion.div
              {...fadeUp(0.18)}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                id="hero-view-work"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B8F228] hover:bg-[#CDF75A] px-5 py-3 text-sm font-semibold text-[#0B0C0B] transition-colors"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                id="hero-download-cv"
                className="inline-flex items-center gap-2 rounded-lg border border-[rgba(243,242,236,0.16)] bg-[#141614] hover:bg-[#1A1D1A] hover:border-[rgba(243,242,236,0.28)] px-5 py-3 text-sm font-medium text-[#F3F2EC] transition-all"
              >
                <Download className="h-4 w-4 text-[#B8F228]" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aman Singh on GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(243,242,236,0.12)] bg-[#131513] text-[#A8A8A0] hover:text-[#F3F2EC] hover:border-[rgba(243,242,236,0.26)] transition-colors"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aman Singh on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(243,242,236,0.12)] bg-[#131513] text-[#A8A8A0] hover:text-[#F3F2EC] hover:border-[rgba(243,242,236,0.26)] transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  aria-label="Email Aman Singh"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(243,242,236,0.12)] bg-[#131513] text-[#A8A8A0] hover:text-[#F3F2EC] hover:border-[rgba(243,242,236,0.26)] transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Typographic Technical Dossier */}
          <motion.aside
            {...fadeUp(0.2)}
            aria-label="Technical profile overview"
            className="lg:col-span-5"
          >
            <div className="card-surface rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[rgba(243,242,236,0.08)]">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A8A8A0]">
                  Candidate Profile
                </span>
                <span className="font-mono text-[11px] text-[#B8F228]">
                  {PROFILE.location}
                </span>
              </div>

              <dl className="divide-y divide-[rgba(243,242,236,0.07)]">
                {DOSSIER_ITEMS.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#70716B] mb-1">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#F3F2EC]">
                      {item.primary}
                    </dd>
                    <dd className="text-xs text-[#A8A8A0] mt-0.5">{item.secondary}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-4 border-t border-[rgba(243,242,236,0.08)] flex items-center justify-between text-xs">
                <span className="font-mono text-[#70716B]">Selected Repositories</span>
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[#F3F2EC] hover:text-[#B8F228] transition-colors"
                >
                  <span>@amnxingg</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
