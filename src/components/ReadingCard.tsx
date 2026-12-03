"use client";

import type { Reading } from "@/lib/types";
import { formatDateLabel, formatTime } from "@/lib/storage";
import { classifyHeartRate } from "@/lib/who";
import { CategoryBadge } from "./CategoryBadge";

export function ReadingCard({
  reading,
  onDelete,
}: {
  reading: Reading;
  onDelete: (id: string) => void;
}) {
  const hr = classifyHeartRate(reading.heartRate);

  return (
    <article className="surface-card rounded-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-sky-700">
            {formatDateLabel(reading.recordedAt)} · {formatTime(reading.recordedAt)}
          </p>
          <p className="mt-1 font-display text-3xl tracking-tight text-[var(--ink)]">
            {reading.systolic}
            <span className="text-xl text-[var(--muted)]">/</span>
            {reading.diastolic}
            <span className="ml-1.5 font-sans text-sm font-medium text-[var(--muted)]">
              mmHg
            </span>
          </p>
        </div>
        <CategoryBadge
          systolic={reading.systolic}
          diastolic={reading.diastolic}
          compact
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span className="text-[var(--ink)]">
          <span className="text-[var(--muted)]">HR </span>
          <strong className="font-semibold">{reading.heartRate}</strong> bpm
          <span
            className={`ml-1.5 text-xs ${
              hr.tone === "ok"
                ? "text-teal-700"
                : hr.tone === "low"
                  ? "text-sky-700"
                  : "text-rose-700"
            }`}
          >
            ({hr.label})
          </span>
        </span>
      </div>

      {reading.note && (
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          {reading.note}
        </p>
      )}

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => onDelete(reading.id)}
          className="text-xs font-medium text-rose-600/80 hover:text-rose-700"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
