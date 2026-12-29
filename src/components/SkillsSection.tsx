"use client";

import { useState } from "react";
import { Code2, Cpu, Database, Layers, Terminal, Users } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const ICON_MAP: Record<string, typeof Cpu> = {
  "ai-ml": Cpu,
  languages: Code2,
  "libraries-web": Layers,
  "cs-fundamentals": Terminal,
  tools: Database,
  "soft-skills": Users,
};

type FilterTab = "all" | "primary" | "secondary";

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterTab>("all");

  const filteredGroups = SKILL_GROUPS.filter((group) => {
    if (filter === "all") return true;
    return group.tier === filter;
  });

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-b border-[rgba(243,242,236,0.07)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Languages, ML tooling & systems."
          description="Grouped by engineering domain across AI/ML pipelines, backend web frameworks, and computer science fundamentals."
        />

        {/* Filter Controls */}
        <Reveal className="mb-8 flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: "All Categories" },
              { id: "primary", label: "AI/ML, Languages & Web" },
              { id: "secondary", label: "Fundamentals, Tools & Soft Skills" },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-mono transition-all cursor-pointer ${
                  active
                    ? "bg-[#B8F228] text-[#0B0C0B] font-semibold"
                    : "bg-[#131513] text-[#A8A8A0] border border-[rgba(243,242,236,0.1)] hover:text-[#F3F2EC] hover:border-[rgba(243,242,236,0.22)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGroups.map((group: SkillGroup, idx: number) => {
            const Icon = ICON_MAP[group.id] ?? Code2;
            const isPrimary = group.tier === "primary";
            return (
              <Reveal key={group.id} delay={idx * 0.05}>
                <div className="card-surface h-full rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="inline-flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                            isPrimary
                              ? "border-[#B8F228]/30 bg-[#B8F228]/10 text-[#B8F228]"
                              : "border-[rgba(243,242,236,0.12)] bg-[#1A1D1A] text-[#A8A8A0]"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3
                          className="text-base font-semibold text-[#F3F2EC]"
                          style={{ fontFamily: "var(--font-space-grotesk)" }}
                        >
                          {group.category}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-[#70716B]">
                        {String(group.items.length).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="text-xs text-[#A8A8A0] leading-relaxed mb-5">
                      {group.description}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2" aria-label={group.category}>
                    {group.items.map((skill) => (
                      <li key={skill}>
                        <span className="inline-flex items-center rounded-md border border-[rgba(243,242,236,0.1)] bg-[#0F110F] px-2.5 py-1.5 text-xs font-mono text-[#E5E4DD] hover:border-[#B8F228]/45 hover:text-[#F3F2EC] transition-colors">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
