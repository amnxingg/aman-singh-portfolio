"use client";

import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { PROJECTS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";
import { ProjectVisual } from "./ProjectVisuals";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-b border-[rgba(243,242,236,0.07)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Engineering work & interactive previews."
          description="Selected AI/ML, security backend, and algorithmic projects built with Python, PyTorch, FastAPI, Flask, React, and C++."
        />

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <article className="card-surface rounded-2xl p-6 sm:p-8 lg:p-9 group">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Left: Project Breakdown */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="font-mono text-xs text-[#B8F228]">
                          {project.index}
                        </span>
                        <span className="h-3 w-px bg-[rgba(243,242,236,0.16)]" aria-hidden="true" />
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A8A8A0]">
                          {project.featuredLabel}
                        </span>
                        <span className="ml-auto font-mono text-xs text-[#70716B]">
                          {project.date}
                        </span>
                      </div>

                      <h3
                        className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#F3F2EC] group-hover:text-[#FFFFFF] transition-colors"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#A8A8A0]">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-sm sm:text-[15px] text-[#C9C8C0] leading-[1.7]">
                        {project.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {project.highlights.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#A8A8A0] leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 rounded-full bg-[#B8F228] shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[rgba(243,242,236,0.08)] flex flex-wrap items-center justify-between gap-4">
                      <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                        {project.stack.map((tech) => (
                          <li key={tech}>
                            <span className="inline-block rounded-md border border-[rgba(243,242,236,0.1)] bg-[#0F110F] px-2.5 py-1 text-[11px] font-mono text-[#D7D6CE]">
                              {tech}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-[rgba(243,242,236,0.16)] bg-[#141614] hover:border-[#B8F228]/60 hover:text-[#B8F228] px-4 py-2 text-xs font-mono font-medium text-[#F3F2EC] transition-colors shrink-0"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>View Source</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Right: Interactive Project Visual */}
                  <div className="lg:col-span-5">
                    <ProjectVisual id={project.id} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
