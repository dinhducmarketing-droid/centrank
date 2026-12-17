import { cn } from "@/lib/utils";

/** Đường sparkline nhỏ trong thẻ KPI. Nhận mảng số; tự chuẩn hóa. */
export function Sparkline({
  data,
  stroke = "var(--primary)",
  className,
}: {
  data: number[];
  stroke?: string;
  className?: string;
}) {
  if (!data || data.length < 2) return null;
  const w = 100;
  const h = 24;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const rng = max - min || 1;
  const pts = data
    .map(
      (v, i) =>
        `${(i / (data.length - 1)) * w},${h - 2 - ((v - min) / rng) * (h - 4)}`,
    )
    .join(" L ");
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={cn("h-6 w-full", className)}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={`M ${pts}`}
        fill="none"
        stroke={stroke}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
