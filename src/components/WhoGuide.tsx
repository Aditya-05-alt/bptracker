import { WHO_RANGES } from "@/lib/who";

export function WhoGuide() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl text-[var(--ink)]">WHO guide</h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
          Adult categories based on WHO / International Society of Hypertension
          (ISH) classifications. Values are in mmHg. This app is for personal
          tracking — not a diagnosis.
        </p>
      </div>

      <ul className="space-y-3">
        {WHO_RANGES.map((range) => (
          <li
            key={range.id}
            className="surface-card rounded-2xl p-4"
            style={{ borderColor: range.border }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: range.color }}
                >
                  {range.label}
                </p>
                <p className="mt-1 font-display text-lg text-[var(--ink)]">
                  {range.systolic}{" "}
                  <span className="text-sm text-[var(--muted)]">/</span>{" "}
                  {range.diastolic}
                </p>
              </div>
              <span
                className="mt-0.5 h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: range.color }}
                aria-hidden
              />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {range.description}
            </p>
          </li>
        ))}
      </ul>

      <div className="surface-card rounded-2xl border-sky-100 p-4">
        <h3 className="text-sm font-semibold text-sky-800">
          Heart rate reference
        </h3>
        <ul className="mt-2 space-y-1.5 text-sm text-[var(--muted)]">
          <li>
            <strong className="text-[var(--ink)]">Below 60 bpm</strong> —
            bradycardia range (resting)
          </li>
          <li>
            <strong className="text-[var(--ink)]">60 – 100 bpm</strong> — typical
            resting adult range
          </li>
          <li>
            <strong className="text-[var(--ink)]">Above 100 bpm</strong> —
            tachycardia range (resting)
          </li>
        </ul>
      </div>

      <p className="text-[11px] leading-relaxed text-[var(--muted)]">
        Tips: measure at the same times daily, avoid caffeine/exercise 30
        minutes prior, keep the cuff at heart level, and take 2–3 readings a
        minute apart when possible.
      </p>
    </div>
  );
}
