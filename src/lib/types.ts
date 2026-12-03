export type TimeOfDay = "morning" | "afternoon" | "evening" | "night";

export type WhoCategory =
  | "optimal"
  | "normal"
  | "high-normal"
  | "grade1"
  | "grade2"
  | "grade3"
  | "isolated-systolic";

export interface Reading {
  id: string;
  systolic: number;
  diastolic: number;
  heartRate: number;
  timeOfDay: TimeOfDay;
  recordedAt: string; // ISO datetime
  note?: string;
}

export interface WhoRangeInfo {
  id: WhoCategory;
  label: string;
  systolic: string;
  diastolic: string;
  description: string;
  color: string;
  bg: string;
  border: string;
}
