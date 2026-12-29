"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Contact"
          title="Let's connect on engineering roles & internships."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Callout */}
          <Reveal className="lg:col-span-7">
            <div className="card-surface h-full rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p
                  className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] leading-[1.25] text-[#F3F2EC]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  Looking for a Computer Science undergraduate with hands-on AI/ML, Python, C++, and full-stack experience?
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#A8A8A0] leading-relaxed max-w-xl">
                  Reach out directly by email or connect via LinkedIn and GitHub. My complete CV is also available for download below.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  id="contact-email-cta"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#B8F228] hover:bg-[#CDF75A] px-5 py-3 text-sm font-semibold text-[#0B0C0B] transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  id="copy-email-btn"
                  className="inline-flex items-center gap-2 rounded-lg border border-[rgba(243,242,236,0.16)] bg-[#141614] hover:border-[rgba(243,242,236,0.3)] px-4 py-3 text-sm font-mono text-[#F3F2EC] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#B8F228]" aria-hidden="true" />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#A8A8A0]" aria-hidden="true" />
                      <span>{PROFILE.contact.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFileName}
                  id="contact-download-cv"
                  className="inline-flex items-center gap-2 rounded-lg border border-[rgba(243,242,236,0.14)] bg-[#111311] hover:border-[#B8F228]/50 px-4 py-3 text-sm font-medium text-[#F3F2EC] transition-colors"
                >
                  <Download className="h-4 w-4 text-[#B8F228]" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Direct Links */}
          <Reveal delay={0.08} className="lg:col-span-5 flex flex-col gap-3.5">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="card-surface rounded-xl p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(243,242,236,0.12)] bg-[#111311] text-[#B8F228]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#70716B]">
                    Email
                  </p>
                  <p className="text-sm font-medium text-[#F3F2EC] truncate">
                    {PROFILE.contact.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#70716B] group-hover:text-[#B8F228] transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface rounded-xl p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(243,242,236,0.12)] bg-[#111311] text-[#F3F2EC]">
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#70716B]">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-[#F3F2EC] truncate">
                    {PROFILE.contact.linkedinHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#70716B] group-hover:text-[#B8F228] transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface rounded-xl p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(243,242,236,0.12)] bg-[#111311] text-[#F3F2EC]">
                  <GitHubIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#70716B]">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-[#F3F2EC] truncate">
                    {PROFILE.contact.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#70716B] group-hover:text-[#B8F228] transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>

            <a
              href={`tel:${PROFILE.contact.phone.replace(/\s+/g, "")}`}
              className="card-surface rounded-xl p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(243,242,236,0.12)] bg-[#111311] text-[#A8A8A0]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#70716B]">
                    Mobile
                  </p>
                  <p className="text-sm font-medium text-[#F3F2EC] truncate">
                    {PROFILE.contact.phone}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#70716B] group-hover:text-[#B8F228] transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
