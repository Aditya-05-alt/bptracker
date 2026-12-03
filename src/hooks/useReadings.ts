"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Reading, TimeOfDay } from "@/lib/types";
import { createId, loadReadings, saveReadings } from "@/lib/storage";

export interface NewReadingInput {
  systolic: number;
  diastolic: number;
  heartRate: number;
  timeOfDay: TimeOfDay;
  recordedAt?: string;
  note?: string;
}

export function useReadings() {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReadings(loadReadings());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveReadings(readings);
  }, [readings, ready]);

  const addReading = useCallback((input: NewReadingInput) => {
    const reading: Reading = {
      id: createId(),
      systolic: input.systolic,
      diastolic: input.diastolic,
      heartRate: input.heartRate,
      timeOfDay: input.timeOfDay,
      recordedAt: input.recordedAt ?? new Date().toISOString(),
      note: input.note?.trim() || undefined,
    };
    setReadings((prev) => [reading, ...prev]);
    return reading;
  }, []);

  const deleteReading = useCallback((id: string) => {
    setReadings((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setReadings([]);
  }, []);

  const stats = useMemo(() => {
    if (readings.length === 0) {
      return {
        count: 0,
        avgSystolic: 0,
        avgDiastolic: 0,
        avgHeartRate: 0,
        latest: null as Reading | null,
      };
    }

    const sum = readings.reduce(
      (acc, r) => {
        acc.sys += r.systolic;
        acc.dia += r.diastolic;
        acc.hr += r.heartRate;
        return acc;
      },
      { sys: 0, dia: 0, hr: 0 }
    );

    const n = readings.length;
    return {
      count: n,
      avgSystolic: Math.round(sum.sys / n),
      avgDiastolic: Math.round(sum.dia / n),
      avgHeartRate: Math.round(sum.hr / n),
      latest: readings[0],
    };
  }, [readings]);

  const byTimeOfDay = useMemo(() => {
    const groups: Record<TimeOfDay, Reading[]> = {
      morning: [],
      afternoon: [],
      evening: [],
      night: [],
    };
    for (const r of readings) {
      groups[r.timeOfDay].push(r);
    }
    return groups;
  }, [readings]);

  return {
    readings,
    ready,
    stats,
    byTimeOfDay,
    addReading,
    deleteReading,
    clearAll,
  };
}
