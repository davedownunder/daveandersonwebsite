"use client";

import { useState } from "react";

/**
 * Coverage matrix for two operators against the same evidence layer.
 *
 * Form: a heatmap, because the question is "who reaches what" — a pattern
 * across a set, not a ranking. Volume is the secondary encoding.
 *
 * Colour: sequential, single hue (brass), light to dark, per the rule that
 * magnitude gets one hue. A zero is NOT the lightest step — no access is
 * categorically different from light use, so it gets its own empty treatment.
 * Counts are printed in every cell, so identity is never colour-alone.
 */

interface Row {
  system: string;
  mine: number;
  theirs: number;
  answers: string;
}

/** Systems of record only. Browser and preview automation excluded. */
const rows: Row[] = [
  { system: "Supermetrics", mine: 1016, theirs: 138, answers: "What every channel did" },
  { system: "Notion", mine: 349, theirs: 369, answers: "Plans and positioning" },
  { system: "HubSpot", mine: 344, theirs: 8, answers: "Campaigns and contacts" },
  { system: "Common Room", mine: 199, theirs: 64, answers: "Community signal" },
  { system: "Slack", mine: 182, theirs: 170, answers: "Decisions, internal data" },
  { system: "Peec", mine: 146, theirs: 164, answers: "AI search visibility" },
  { system: "Google Drive", mine: 42, theirs: 68, answers: "Documents" },
  { system: "Webflow", mine: 77, theirs: 0, answers: "Legacy surfaces" },
  { system: "G2", mine: 45, theirs: 0, answers: "Buyer intent" },
  { system: "ElevenLabs", mine: 13, theirs: 0, answers: "Narration" },
  { system: "Amplitude", mine: 6, theirs: 0, answers: "Product analytics" },
  { system: "Granola", mine: 2, theirs: 0, answers: "Meeting record" },
  { system: "Contact search", mine: 0, theirs: 179, answers: "Who is this person" },
  { system: "Email threads", mine: 0, theirs: 83, answers: "What was promised" },
  { system: "Google Ads", mine: 0, theirs: 37, answers: "Paid search" },
  { system: "Salesforce", mine: 0, theirs: 23, answers: "Pipeline of record" },
];

/** Log-ish buckets: the range spans 2 to 1016, so linear would flatten it. */
const STEPS = [
  { max: 0, bg: "transparent", fg: "var(--color-ink-muted)", label: "no access" },
  { max: 9, bg: "#efe7d3", fg: "var(--color-ink)", label: "1–9" },
  { max: 49, bg: "#ddc99a", fg: "var(--color-ink)", label: "10–49" },
  { max: 199, bg: "#c7a35a", fg: "var(--color-ink)", label: "50–199" },
  // #9c7a34 was here and failed 4.5:1 against BOTH ink (4.19) and cream
  // (3.13) — computed, not eyeballed. Re-stepped to brass-dark, which clears
  // it at 4.53 on cream, and dropped the top step for separation.
  { max: 499, bg: "#7e6127", fg: "var(--color-kraft)", label: "200–499" },
  { max: Infinity, bg: "#4a3714", fg: "var(--color-kraft)", label: "500+" },
];

function step(n: number) {
  return STEPS.find((s) => n <= s.max)!;
}

function Cell({
  n,
  who,
  system,
}: {
  n: number;
  who: string;
  system: string;
}) {
  const s = step(n);
  const [hover, setHover] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        className="h-11 flex items-center justify-center rounded-[3px] font-mono text-[0.78rem] tabular-nums transition-transform"
        style={{
          background: s.bg,
          color: s.fg,
          border: n === 0 ? "1px dashed var(--color-rule)" : "none",
        }}
      >
        {n === 0 ? "—" : n.toLocaleString()}
      </div>
      {hover && (
        <div className="absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[15rem] rounded-md border border-rule bg-paper px-3 py-2 shadow-sm pointer-events-none">
          <p className="text-[0.78rem] text-ink leading-snug">
            <span className="font-medium">{system}</span> · {who}
          </p>
          <p className="text-[0.72rem] text-ink-muted leading-snug mt-0.5">
            {n === 0
              ? "Never reached in a working session"
              : `${n.toLocaleString()} reads`}
          </p>
        </div>
      )}
    </div>
  );
}

export default function SystemsHeatmap() {
  const shared = rows.filter((r) => r.mine > 0 && r.theirs > 0).length;
  const mineOnly = rows.filter((r) => r.mine > 0 && r.theirs === 0).length;
  const theirsOnly = rows.filter((r) => r.mine === 0 && r.theirs > 0).length;

  return (
    <div className="mt-12">
      {/* Legend — ramp plus the zero case, which is not part of the ramp. */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6">
        <span className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-ink-muted">
          Reads per system
        </span>
        <div className="flex items-center gap-1.5">
          {STEPS.slice(1).map((s) => (
            <span key={s.label} className="flex items-center gap-1.5">
              <span
                className="w-4 h-4 rounded-[2px] inline-block"
                style={{ background: s.bg }}
              />
              <span className="font-mono text-[0.65rem] text-ink-muted">
                {s.label}
              </span>
            </span>
          ))}
        </div>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded-[2px] inline-block border border-dashed border-stroke" />
          <span className="font-mono text-[0.65rem] text-ink-muted">
            no access
          </span>
        </span>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[34rem]">
          {/* Header */}
          <div className="grid grid-cols-[minmax(9rem,1.3fr)_5.5rem_5.5rem_minmax(8rem,1fr)] gap-2 pb-2 border-b border-rule">
            <span className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-ink-muted">
              System of record
            </span>
            <span className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-ink-muted text-center">
              Me
            </span>
            <span className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-ink-muted text-center">
              Colleague
            </span>
            <span className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-ink-muted">
              Answers
            </span>
          </div>

          {rows.map((r) => (
            <div
              key={r.system}
              className="grid grid-cols-[minmax(9rem,1.3fr)_5.5rem_5.5rem_minmax(8rem,1fr)] gap-2 py-1.5 items-center border-b border-rule-soft"
            >
              <span className="text-[0.9rem] text-ink">{r.system}</span>
              <Cell n={r.mine} who="me" system={r.system} />
              <Cell n={r.theirs} who="colleague" system={r.system} />
              <span className="text-[0.8rem] text-ink-muted leading-snug">
                {r.answers}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-px bg-rule border border-rule rounded-md overflow-hidden">
        {[
          { n: shared, l: "shared", d: "The common spine. Both of us read these." },
          { n: mineOnly, l: "only me", d: "Creative and brand tooling." },
          { n: theirsOnly, l: "only them", d: "Paid, CRM and outbound." },
        ].map((s) => (
          <div key={s.l} className="bg-paper px-6 py-5">
            <span className="font-serif text-3xl text-ink tabular-nums">
              {s.n}
            </span>
            <span className="block mt-1 text-sm text-ink">{s.l}</span>
            <span className="block mt-1 text-[0.8rem] text-ink-muted leading-snug">
              {s.d}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
