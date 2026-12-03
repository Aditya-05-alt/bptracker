import type { WhoCategory, WhoRangeInfo } from "./types";

/** WHO / ISH adult blood pressure categories */
export const WHO_RANGES: WhoRangeInfo[] = [
  {
    id: "optimal",
    label: "Optimal",
    systolic: "< 120",
    diastolic: "< 80",
    description: "Ideal range. Keep up healthy habits.",
    color: "#0f766e",
    bg: "#ccfbf1",
    border: "#5eead4",
  },
  {
    id: "normal",
    label: "Normal",
    systolic: "120 – 129",
    diastolic: "80 – 84",
    description: "Within a healthy range for most adults.",
    color: "#047857",
    bg: "#d1fae5",
    border: "#6ee7b7",
  },
  {
    id: "high-normal",
    label: "High-normal",
    systolic: "130 – 139",
    diastolic: "85 – 89",
    description: "Elevated. Monitor regularly and review lifestyle.",
    color: "#a16207",
    bg: "#fef9c3",
    border: "#fde047",
  },
  {
    id: "grade1",
    label: "Grade 1 hypertension",
    systolic: "140 – 159",
    diastolic: "90 – 99",
    description: "Mild hypertension. Discuss with a clinician.",
    color: "#c2410c",
    bg: "#ffedd5",
    border: "#fdba74",
  },
  {
    id: "grade2",
    label: "Grade 2 hypertension",
    systolic: "160 – 179",
    diastolic: "100 – 109",
    description: "Moderate hypertension. Seek medical advice.",
    color: "#b91c1c",
    bg: "#fee2e2",
    border: "#fca5a5",
  },
  {
    id: "grade3",
    label: "Grade 3 hypertension",
    systolic: "≥ 180",
    diastolic: "≥ 110",
    description: "Severe. Seek urgent medical attention.",
    color: "#9f1239",
    bg: "#ffe4e6",
    border: "#fda4af",
  },
  {
    id: "isolated-systolic",
    label: "Isolated systolic",
    systolic: "≥ 140",
    diastolic: "< 90",
    description: "High systolic with normal diastolic. Common with age.",
    color: "#9a3412",
    bg: "#ffedd5",
    border: "#fdba74",
  },
];

export function classifyBp(systolic: number, diastolic: number): WhoCategory {
  if (systolic >= 140 && diastolic < 90) return "isolated-systolic";
  if (systolic >= 180 || diastolic >= 110) return "grade3";
  if (systolic >= 160 || diastolic >= 100) return "grade2";
  if (systolic >= 140 || diastolic >= 90) return "grade1";
  if (systolic >= 130 || diastolic >= 85) return "high-normal";
  if (systolic >= 120 || diastolic >= 80) return "normal";
  return "optimal";
}

export function getWhoInfo(category: WhoCategory): WhoRangeInfo {
  return WHO_RANGES.find((r) => r.id === category) ?? WHO_RANGES[0];
}

/** Resting adult heart rate bands (approximate clinical reference) */
export function classifyHeartRate(bpm: number): {
  label: string;
  tone: "low" | "ok" | "high";
} {
  if (bpm < 60) return { label: "Bradycardia range", tone: "low" };
  if (bpm <= 100) return { label: "Normal resting", tone: "ok" };
  return { label: "Tachycardia range", tone: "high" };
}
