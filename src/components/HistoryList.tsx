"use client";

import { useMemo } from "react";
import type { Reading } from "@/lib/types";
import { formatDateLabel } from "@/lib/storage";
import { ReadingCard } from "./ReadingCard";

export function HistoryList({
  readings,
  onDelete,
  onClearAll,
}: {
  readings: Reading[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}) {
  const groups = useMemo(() => {
    const map = new Map<string, Reading[]>();
    for (const r of readings) {
      const key = new Date(r.recordedAt).toDateString();
      const list = map.get(key) ?? [];
      list.push(r);
      map.set(key, list);
    }
    return Array.from(map.entries());
  }, [readings]);

  if (readings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--line)] bg-white/50 px-5 py-12 text-center">
        <p className="font-display text-xl text-[var(--ink)]">No readings yet</p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Log your first BP and heart rate from the Log tab.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-[var(--ink)]">History</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {readings.length} reading{readings.length === 1 ? "" : "s"} · by your
            custom date & time
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (confirm("Clear all saved readings on this device?")) onClearAll();
          }}
          className="text-xs font-medium text-[var(--muted)] hover:text-rose-700"
        >
          Clear all
        </button>
      </div>

      {groups.map(([dayKey, dayReadings]) => (
        <section key={dayKey} className="space-y-3">
          <h3 className="sticky top-0 z-10 -mx-1 bg-[color-mix(in_srgb,var(--canvas)_88%,transparent)] px-1 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)] backdrop-blur">
            {formatDateLabel(dayReadings[0].recordedAt)}
          </h3>
          {dayReadings.map((r) => (
            <ReadingCard key={r.id} reading={r} onDelete={onDelete} />
          ))}
        </section>
      ))}
    </div>
  );
}
