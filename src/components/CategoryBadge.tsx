import { getWhoInfo, classifyBp } from "@/lib/who";

export function CategoryBadge({
  systolic,
  diastolic,
  compact = false,
}: {
  systolic: number;
  diastolic: number;
  compact?: boolean;
}) {
  const info = getWhoInfo(classifyBp(systolic, diastolic));

  return (
    <span
      className={`inline-flex items-center rounded-md font-medium ${
        compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
      }`}
      style={{
        color: info.color,
        backgroundColor: info.bg,
        border: `1px solid ${info.border}`,
      }}
    >
      {info.label}
    </span>
  );
}
