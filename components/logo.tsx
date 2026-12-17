import { cn } from "@/lib/utils";

/**
 * Logo Centrank — "Hub kết nối": một tâm nối tới nhiều điểm,
 * thể hiện việc gom mọi kênh về một cổng. Nền xanh thương hiệu phẳng
 * (#2563EB) theo design system mới — không gradient.
 * Kích thước điều khiển qua className (vd "size-8").
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-grid place-items-center", className)}>
      <svg
        viewBox="0 0 64 64"
        className="size-full"
        role="img"
        aria-label="Centrank"
      >
        <rect width="64" height="64" rx="14" fill="#2563EB" />
        <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
          <line x1="32" y1="32" x2="32" y2="15" />
          <line x1="32" y1="32" x2="16" y2="43" />
          <line x1="32" y1="32" x2="48" y2="43" />
        </g>
        <circle cx="32" cy="15" r="3.4" fill="#fff" />
        <circle cx="16" cy="43" r="3.4" fill="#fff" />
        <circle cx="48" cy="43" r="3.4" fill="#fff" />
        <circle cx="32" cy="32" r="5.6" fill="#fff" />
      </svg>
    </span>
  );
}

/** Logo đầy đủ: biểu tượng + chữ "Centrank". */
export function Logo({
  className,
  markClassName = "size-8",
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-bold", className)}>
      <LogoMark className={markClassName} />
      Centrank
    </span>
  );
}
