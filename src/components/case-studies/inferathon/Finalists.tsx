"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/case-studies/shared/ui";
import { finalists, tracks, type TrackId } from "@/data/inferathon";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Chapter 5: all twelve finalists as a compact ledger, filterable by track. One row each: project and team,
 * lead and country, one line on what it does, and a link to the code. The winners get their own chapters.
 */
export default function Finalists() {
  const [track, setTrack] = useState<TrackId | "all">("all");
  const shown = finalists.filter((f) => track === "all" || f.track === track);
  const short = (id: TrackId) => tracks.find((t) => t.id === id)!.short;
  const filters = [{ id: "all" as const, name: "All" }, ...tracks.map((t) => ({ id: t.id, name: t.name }))];

  return (
    <Section id="finalists">
      <SectionHeading id="finalists-title" title="12 finalists, two tracks" index="05" intro="Twelve teams made the final, each scored out of 90. Filter them by track." />

      <div role="group" aria-label="Filter by track" className="mb-[1.618rem] flex flex-wrap gap-[0.618rem]">
        {filters.map((f) => {
          const on = track === f.id;
          const n = f.id === "all" ? finalists.length : finalists.filter((x) => x.track === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setTrack(f.id)}
              className={`relative min-h-10 rounded-full border px-[1rem] py-[0.618rem] text-[0.786rem]/[1.5] transition-colors ${on ? "border-transparent text-ink" : "border-line-strong text-muted hover:border-paper hover:text-paper"}`}
            >
              {on && <motion.span layoutId="track-pill" className="absolute inset-0 rounded-full bg-paper" transition={{ duration: 0.4, ease }} />}
              <span className="relative">{f.name}</span>
              <span className={`relative ml-[0.618rem] font-mono text-[11px] ${on ? "text-ink/60" : "text-subtle"}`}>{String(n).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="relative border-t border-line">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((f) => (
            <motion.li
              key={f.name}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className="grid gap-[0.618rem] border-b border-line py-[1rem] md:grid-cols-[14rem_minmax(0,1fr)_auto] md:items-baseline md:gap-[1.618rem] lg:grid-cols-[17rem_minmax(0,1fr)_auto]"
            >
              <div className="min-w-0">
                <p className="flex items-baseline gap-[0.618rem]">
                  <span className="truncate font-display text-[1.272rem]/[1.5] font-bold [font-stretch:88%]">{f.name}</span>
                  {f.winner && <span className="shrink-0 rounded-full bg-orange px-[0.618rem] py-px font-mono text-[11px] tracking-[0.08em] text-[#0d0e0c] uppercase">Winner, {short(f.track)}</span>}
                </p>
                <p className="mt-[0.382rem] text-[13px] text-subtle">Team {f.team} · {f.lead} · {f.country}</p>
              </div>
              <p className="text-[0.786rem]/[1.5] leading-snug text-muted">{f.text}</p>
              <div className="flex items-center justify-between gap-[1rem] md:justify-end">
                <span className="label uppercase">{short(f.track)}</span>
                <a href={f.repo} target="_blank" rel="noopener noreferrer" className="label inline-flex min-h-6 items-center gap-1 uppercase transition-colors hover:text-orange">
                  Code <ArrowUpRight className="size-3" aria-hidden />
                  <span className="sr-only">for {f.name} (opens GitHub)</span>
                </a>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}
