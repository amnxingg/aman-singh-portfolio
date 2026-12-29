import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(243,242,236,0.08)] bg-[#090A09]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#70716B]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono">
          <span className="text-[#A8A8A0]">{PROFILE.name}</span>
          <span aria-hidden="true">·</span>
          <span>BTech CSE · Lovely Professional University</span>
        </div>

        <div className="flex items-center gap-5 font-mono">
          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFileName}
            className="text-[#A8A8A0] hover:text-[#B8F228] transition-colors"
          >
            CV (PDF)
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A8A8A0] hover:text-[#F3F2EC] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A8A8A0] hover:text-[#F3F2EC] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[rgba(243,242,236,0.12)] text-[#A8A8A0] hover:text-[#B8F228] hover:border-[#B8F228]/50 transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
