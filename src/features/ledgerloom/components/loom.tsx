"use client";

import { motion, type Variants } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Hero visual: three source threads (bank feed, invoices, receipts) weave into
 * ledger rows that arrive already matched. The page's single orchestrated motion.
 */

type Thread = { id: string; label: string; color: string; y: number };

const threads: Thread[] = [
  { id: "bank", label: "Bank feed", color: "var(--ll-saffron)", y: 70 },
  { id: "invoices", label: "Invoices", color: "var(--ll-teal)", y: 170 },
  { id: "receipts", label: "Receipts", color: "var(--ll-madder)", y: 270 },
];

type Row = {
  date: string;
  what: string;
  amount: string;
  sources: Thread["id"][];
};

const rows: Row[] = [
  {
    date: "Mar 03",
    what: "Harbor Print Co. — invoice 1042",
    amount: "+2,480.00",
    sources: ["bank", "invoices"],
  },
  {
    date: "Mar 03",
    what: "Office lease, March",
    amount: "−1,950.00",
    sources: ["bank", "receipts"],
  },
  {
    date: "Mar 04",
    what: "Pine & Oak Studio — invoice 1039",
    amount: "+860.00",
    sources: ["bank", "invoices"],
  },
  {
    date: "Mar 05",
    what: "Fuel, delivery van",
    amount: "−74.35",
    sources: ["bank", "receipts"],
  },
  {
    date: "Mar 05",
    what: "Card processor payout",
    amount: "+3,112.90",
    sources: ["bank", "invoices"],
  },
];

const colorOf = (id: Thread["id"]) =>
  threads.find((t) => t.id === id)?.color ?? "currentColor";

/**
 * Hydration-safe motion: server and first client render are identical ("hidden").
 * The reduced-motion preference is read only after mount, then everything plays,
 * or jumps straight to the end when the user asked for less motion.
 */
function useEntrance() {
  const [state, setState] = useState<{ ready: boolean; reduce: boolean }>({
    ready: false,
    reduce: false,
  });
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setState({ ready: true, reduce });
  }, []);
  return state;
}

const threadVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: ({ delay, reduce }: { delay: number; reduce: boolean }) => ({
    pathLength: 1,
    opacity: 1,
    transition: reduce
      ? { duration: 0 }
      : { duration: 1.4, delay, ease: [0.65, 0, 0.35, 1] },
  }),
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  shown: ({ delay, reduce }: { delay: number; reduce: boolean }) => ({
    opacity: 1,
    x: 0,
    transition: reduce ? { duration: 0 } : { delay, duration: 0.4 },
  }),
};

export function Loom() {
  const { ready, reduce } = useEntrance();
  const play = ready ? "shown" : "hidden";

  // Geometry in % of the loom's height: ledger header ≈ 17%, rows share the rest.
  const rowY = (i: number) => 17 + (83 / rows.length) * (i + 0.5);
  const sourceY: Record<Thread["id"], number> = {
    bank: 22,
    invoices: 52,
    receipts: 82,
  };

  return (
    <div className="relative grid grid-cols-[minmax(0,0.75fr)_minmax(0,1.7fr)] items-stretch">
      {/* Threads: each source runs to exactly the ledger rows it matched. */}
      <div className="relative">
        {threads.map((t) => (
          <span
            key={t.id}
            className="absolute left-0 -translate-y-[calc(100%+6px)] text-[13px] font-medium text-[var(--ll-ink)]"
            style={{ top: `${sourceY[t.id]}%` }}
          >
            {t.label}
          </span>
        ))}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {threads.map((t, ti) =>
            rows.map((r, ri) =>
              r.sources.includes(t.id) ? (
                <motion.path
                  key={`${t.id}-${r.what}`}
                  d={`M0 ${sourceY[t.id]} C 45 ${sourceY[t.id]}, 55 ${rowY(ri)}, 100 ${rowY(ri)}`}
                  fill="none"
                  stroke={t.color}
                  strokeWidth={2}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  variants={threadVariants}
                  initial="hidden"
                  animate={play}
                  custom={{ delay: 0.12 * ti + 0.08 * ri, reduce }}
                />
              ) : null,
            ),
          )}
        </svg>
      </div>

      {/* Ledger */}
      <div className="rounded-[6px] bg-white shadow-[0_1px_0_var(--ll-rule),0_24px_48px_-24px_rgb(30_42_74/0.35)] ring-1 ring-[var(--ll-rule)]">
        <div className="flex items-baseline justify-between border-b border-[var(--ll-rule)] px-5 py-3">
          <p className="font-heading text-sm font-semibold text-[var(--ll-ink)]">
            March ledger
          </p>
          <p className="text-xs text-[var(--ll-ink-soft)]">5 of 5 matched</p>
        </div>
        <ol>
          {rows.map((r, i) => (
            <motion.li
              key={r.what}
              className="grid grid-cols-[3.5rem_1fr_auto_auto] items-center gap-3 border-b border-[var(--ll-rule)] px-5 py-3 text-[13px] last:border-b-0"
              variants={rowVariants}
              initial="hidden"
              animate={play}
              custom={{ delay: 1.1 + i * 0.18, reduce }}
            >
              <span className="text-[var(--ll-ink-soft)]">{r.date}</span>
              <span className="truncate text-[var(--ll-ink)]">{r.what}</span>
              <span className="tabular-nums font-medium text-[var(--ll-ink)]">
                {r.amount}
              </span>
              <span className="flex gap-1">
                <span className="sr-only">{`Matched from ${r.sources.join(" and ")}`}</span>
                {r.sources.map((s) => (
                  <span
                    key={s}
                    className="size-2 rounded-full"
                    style={{ background: colorOf(s) }}
                  />
                ))}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
