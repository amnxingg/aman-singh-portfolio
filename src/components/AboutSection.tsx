"use client";

import { MapPin } from "lucide-react";
import { ABOUT_COPY, PROFILE } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-[rgba(243,242,236,0.07)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Building from fundamentals to production."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Lead statement & coordinates */}
          <Reveal className="lg:col-span-5 space-y-5">
            <p
              className="text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-[1.4] text-[#F3F2EC]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {ABOUT_COPY.lead}
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#A8A8A0] pt-1">
              <MapPin className="h-3.5 w-3.5 text-[#B8F228]" aria-hidden="true" />
              <span>{PROFILE.location} · Lovely Professional University</span>
            </div>
          </Reveal>

          {/* Narrative paragraphs */}
          <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
            {ABOUT_COPY.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base text-[#A8A8A0] leading-[1.8]"
              >
                {paragraph}
              </p>
            ))}

            {/* 3 grounded summary pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              {ABOUT_COPY.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="card-surface rounded-xl p-4"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#70716B]">
                    {pillar.label}
                  </p>
                  <p
                    className="mt-1.5 text-sm font-semibold text-[#F3F2EC]"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {pillar.value}
                  </p>
                  <p className="mt-1 text-xs text-[#A8A8A0] leading-relaxed">
                    {pillar.meta}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
