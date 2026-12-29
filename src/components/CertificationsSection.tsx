"use client";

import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 border-b border-[rgba(243,242,236,0.07)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Certifications"
          title="Verified technical credentials."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.06}>
              <div className="card-surface h-full rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#B8F228]/30 bg-[#B8F228]/10 text-[#B8F228]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#70716B]">
                      {cert.date}
                    </span>
                  </div>

                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8A8A0] mb-1.5">
                    {cert.issuer}
                  </p>
                  <h3
                    className="text-lg font-semibold tracking-[-0.015em] text-[#F3F2EC]"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-5 pt-4 border-t border-[rgba(243,242,236,0.08)] flex items-center justify-between">
                  <span className="font-mono text-xs text-[#A8A8A0]">
                    {cert.category}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8F228]" aria-hidden="true" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
