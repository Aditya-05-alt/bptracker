"use client";

import { FormEvent, useState } from "react";
import { inferTimeOfDay } from "@/lib/storage";
import { classifyBp, classifyHeartRate, getWhoInfo } from "@/lib/who";
import type { NewReadingInput } from "@/hooks/useReadings";
import { CategoryBadge } from "./CategoryBadge";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function toDateValue(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function toTimeValue(date = new Date()) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function parseCustomDateTime(dateValue: string, timeValue: string): Date | null {
  if (!dateValue || !timeValue) return null;
  const parsed = new Date(`${dateValue}T${timeValue}`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed;
}

export function AddReadingForm({
  onSubmit,
}: {
  onSubmit: (input: NewReadingInput) => void;
}) {
  const now = new Date();
  const [systolic, setSystolic] = useState("");
  const [diastolic, setDiastolic] = useState("");
  const [heartRate, setHeartRate] = useState("");
  const [dateValue, setDateValue] = useState(toDateValue(now));
  const [timeValue, setTimeValue] = useState(toTimeValue(now));
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [savedFlash, setSavedFlash] = useState(false);

  const sys = Number(systolic);
  const dia = Number(diastolic);
  const hr = Number(heartRate);
  const previewReady =
    systolic !== "" &&
    diastolic !== "" &&
    !Number.isNaN(sys) &&
    !Number.isNaN(dia) &&
    sys > 0 &&
    dia > 0;

  const hrMeta =
    heartRate !== "" && !Number.isNaN(hr) && hr > 0
      ? classifyHeartRate(hr)
      : null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (
      !systolic ||
      !diastolic ||
      !heartRate ||
      Number.isNaN(sys) ||
      Number.isNaN(dia) ||
      Number.isNaN(hr)
    ) {
      setError("Enter systolic, diastolic, and heart rate.");
      return;
    }
    if (sys < 70 || sys > 250 || dia < 40 || dia > 150) {
      setError("BP values look out of range. Double-check the numbers.");
      return;
    }
    if (dia >= sys) {
      setError("Diastolic should be lower than systolic.");
      return;
    }
    if (hr < 30 || hr > 220) {
      setError("Heart rate looks out of range.");
      return;
    }

    const when = parseCustomDateTime(dateValue, timeValue);
    if (!when) {
      setError("Enter a valid date and time.");
      return;
    }

    onSubmit({
      systolic: Math.round(sys),
      diastolic: Math.round(dia),
      heartRate: Math.round(hr),
      timeOfDay: inferTimeOfDay(when),
      recordedAt: when.toISOString(),
      note,
    });

    const reset = new Date();
    setSystolic("");
    setDiastolic("");
    setHeartRate("");
    setNote("");
    setDateValue(toDateValue(reset));
    setTimeValue(toTimeValue(reset));
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1800);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h2 className="font-display text-2xl text-[var(--ink)]">Log reading</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Sit quietly for 5 minutes, then measure. Enter the exact date and time.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Systolic
          </span>
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            value={systolic}
            onChange={(e) => setSystolic(e.target.value.replace(/\D/g, ""))}
            placeholder="120"
            className="field"
            aria-label="Systolic pressure"
          />
          <span className="mt-1 block text-[11px] text-[var(--muted)]">
            mmHg · top number
          </span>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Diastolic
          </span>
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            value={diastolic}
            onChange={(e) => setDiastolic(e.target.value.replace(/\D/g, ""))}
            placeholder="80"
            className="field"
            aria-label="Diastolic pressure"
          />
          <span className="mt-1 block text-[11px] text-[var(--muted)]">
            mmHg · bottom number
          </span>
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
          Heart rate
        </span>
        <input
          inputMode="numeric"
          pattern="[0-9]*"
          value={heartRate}
          onChange={(e) => setHeartRate(e.target.value.replace(/\D/g, ""))}
          placeholder="72"
          className="field"
          aria-label="Heart rate"
        />
        <span className="mt-1 flex items-center justify-between text-[11px] text-[var(--muted)]">
          <span>bpm · beats per minute</span>
          {hrMeta && (
            <span
              className={
                hrMeta.tone === "ok"
                  ? "text-teal-700"
                  : hrMeta.tone === "low"
                    ? "text-sky-700"
                    : "text-rose-700"
              }
            >
              {hrMeta.label}
            </span>
          )}
        </span>
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Date
          </span>
          <input
            type="date"
            value={dateValue}
            onChange={(e) => setDateValue(e.target.value)}
            className="field"
            aria-label="Reading date"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Time
          </span>
          <input
            type="time"
            value={timeValue}
            onChange={(e) => setTimeValue(e.target.value)}
            className="field"
            aria-label="Reading time"
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
          Note <span className="font-normal normal-case">(optional)</span>
        </span>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          placeholder="After coffee, before meds…"
          className="field resize-none"
        />
      </label>

      {previewReady && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2.5">
          <div>
            <p className="text-xs text-[var(--muted)]">WHO category preview</p>
            <p className="font-display text-lg text-[var(--ink)]">
              {sys}/{dia}{" "}
              <span className="text-sm font-sans text-[var(--muted)]">mmHg</span>
            </p>
          </div>
          <CategoryBadge systolic={sys} diastolic={dia} />
        </div>
      )}

      {error && (
        <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary w-full">
        {savedFlash ? "Saved" : "Save reading"}
      </button>

      {previewReady && (
        <p className="text-center text-[11px] leading-relaxed text-[var(--muted)]">
          {getWhoInfo(classifyBp(sys, dia)).description}
        </p>
      )}
    </form>
  );
}
