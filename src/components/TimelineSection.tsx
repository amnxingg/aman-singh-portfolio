"use client";

import { GraduationCap, Terminal } from "lucide-react";
import { TIMELINE } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function TimelineSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-b border-[rgba(243,242,236,0.07)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience & Education"
          title="Training & academic foundation."
          description="Hands-on algorithmic training in C++ paired with ongoing undergraduate Computer Science studies."
        />

        <div className="relative pl-6 sm:pl-9">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[13px] top-2 bottom-2 w-px bg-[rgba(243,242,236,0.12)]"
          />

          <div className="space-y-8">
            {TIMELINE.map((item, idx) => {
              const isTraining = item.type === "Training";
              const isPresent = item.period.includes("Present");
              return (
                <Reveal key={item.id} delay={idx * 0.06}>
                  <div className="relative">
                    {/* Node Marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-6 sm:-left-9 top-6 flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full border ${
                        isPresent || isTraining
                          ? "border-[#B8F228]/60 bg-[#141A10] text-[#B8F228]"
                          : "border-[rgba(243,242,236,0.2)] bg-[#131513] text-[#A8A8A0]"
                      }`}
                    >
                      {isTraining ? (
                        <Terminal className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
                      ) : (
                        <GraduationCap className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
                      )}
                    </span>

                    <div className="card-surface rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`rounded-md px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] ${
                              isTraining
                                ? "bg-[#B8F228]/12 text-[#B8F228] border border-[#B8F228]/25"
                                : "bg-[#1A1D1A] text-[#A8A8A0] border border-[rgba(243,242,236,0.1)]"
                            }`}
                          >
                            {item.type === "Training" ? "Summer Training" : "Education"}
                          </span>
                          {item.grade ? (
                            <span className="font-mono text-xs text-[#F3F2EC]">
                              {item.grade}
                            </span>
                          ) : null}
                        </div>

                        <span className="font-mono text-xs text-[#A8A8A0]">
                          {item.period}
                        </span>
                      </div>

                      <h3
                        className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#F3F2EC]"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                      >
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-[#A8A8A0]">
                        {item.organization}
                        {item.location ? (
                          <span className="text-[#70716B]"> · {item.location}</span>
                        ) : null}
                      </p>

                      {item.details.length > 0 ? (
                        <ul className="mt-4 space-y-2 border-t border-[rgba(243,242,236,0.08)] pt-4">
                          {item.details.map((detail, dIdx) => (
                            <li
                              key={dIdx}
                              className="flex items-start gap-2.5 text-sm text-[#A8A8A0] leading-relaxed"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 rounded-full bg-[#B8F228] shrink-0"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
