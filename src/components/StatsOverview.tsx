import type { Reading } from "@/lib/types";
import { CategoryBadge } from "./CategoryBadge";

export function StatsOverview({
  count,
  avgSystolic,
  avgDiastolic,
  avgHeartRate,
  latest,
}: {
  count: number;
  avgSystolic: number;
  avgDiastolic: number;
  avgHeartRate: number;
  latest: Reading | null;
}) {
  if (count === 0 || !latest) {
    return (
      <div className="surface-card rounded-2xl p-4">
        <p className="text-sm text-[var(--muted)]">
          Averages and your latest WHO category appear after you save a reading.
          Data stays in this browser only.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="surface-card col-span-2 rounded-2xl p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-500">
              Latest reading
            </p>
            <p className="mt-1 font-display text-3xl text-[var(--ink)]">
              {latest.systolic}/{latest.diastolic}
            </p>
            <p className="mt-0.5 text-sm text-[var(--muted)]">
              HR {latest.heartRate} bpm
            </p>
          </div>
          <CategoryBadge
            systolic={latest.systolic}
            diastolic={latest.diastolic}
          />
        </div>
      </div>

      <Stat label="Avg BP" value={`${avgSystolic}/${avgDiastolic}`} unit="mmHg" />
      <Stat label="Avg HR" value={`${avgHeartRate}`} unit="bpm" />
      <div className="col-span-2 rounded-xl border border-sky-100 bg-sky-50/80 px-3 py-2 text-center text-xs text-[var(--muted)]">
        Based on <strong className="text-[var(--ink)]">{count}</strong> reading
        {count === 1 ? "" : "s"} saved locally on this device
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="surface-card rounded-2xl p-3.5">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-sky-700">
        {label}
      </p>
      <p className="mt-1 font-display text-2xl text-[var(--ink)]">
        {value}
        <span className="ml-1 font-sans text-xs font-medium text-[var(--muted)]">
          {unit}
        </span>
      </p>
    </div>
  );
}
