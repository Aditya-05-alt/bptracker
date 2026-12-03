"use client";

import { useState } from "react";
import { useReadings } from "@/hooks/useReadings";
import { AddReadingForm } from "./AddReadingForm";
import { HistoryList } from "./HistoryList";
import { WhoGuide } from "./WhoGuide";
import { StatsOverview } from "./StatsOverview";

type Tab = "log" | "history" | "guide";

const TABS: Array<{ id: Tab; label: string }> = [
  { id: "log", label: "Log" },
  { id: "history", label: "History" },
  { id: "guide", label: "WHO" },
];

export function BpTracker() {
  const [tab, setTab] = useState<Tab>("log");
  const { readings, ready, stats, addReading, deleteReading, clearAll } =
    useReadings();

  return (
    <div className="relative mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] sm:px-5">
      <header className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-500">
          Daily follow-up
        </p>
        <h1 className="font-display mt-1 text-4xl leading-none tracking-tight text-[var(--ink)]">
          BP Tracker
        </h1>
        <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-[var(--muted)]">
          Blood pressure and heart rate, tagged by time of day, with WHO ranges.
        </p>
        <p className="mt-3 inline-flex items-center rounded-full bg-sky-100/90 px-3 py-1 text-[11px] font-semibold text-sky-800 ring-1 ring-sky-200">
          Stored locally on this device only
        </p>
      </header>

      {!ready ? (
        <div className="surface-card rounded-2xl p-6 text-sm text-[var(--muted)]">
          Loading saved readings…
        </div>
      ) : (
        <>
          {tab === "log" && (
            <div className="space-y-5">
              <StatsOverview {...stats} />
              <div className="surface-card rounded-2xl p-4 sm:p-5">
                <AddReadingForm
                  onSubmit={(input) => {
                    addReading(input);
                    setTab("history");
                  }}
                />
              </div>
            </div>
          )}

          {tab === "history" && (
            <HistoryList
              readings={readings}
              onDelete={deleteReading}
              onClearAll={clearAll}
            />
          )}

          {tab === "guide" && <WhoGuide />}
        </>
      )}

      <nav
        className="fixed inset-x-0 bottom-0 z-20 border-t border-rose-100/80 bg-white/85 backdrop-blur-md"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="Primary"
      >
        <div className="mx-auto grid max-w-lg grid-cols-3 gap-1 px-3 py-2">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-xl px-2 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-gradient-to-br from-rose-500 to-sky-600 text-white shadow-md shadow-rose-300/40"
                    : "text-[var(--muted)] hover:bg-rose-50 hover:text-[var(--ink)]"
                }`}
              >
                {t.label}
                {t.id === "history" && readings.length > 0 && (
                  <span
                    className={`ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-[10px] ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {readings.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
