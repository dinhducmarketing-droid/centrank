import { ArrowUpRight, Search, Sparkles, LayoutDashboard } from "lucide-react";
import { LogoMark } from "@/components/logo";

/**
 * "Ảnh chụp" dashboard giả lập cho hero — thuần markup + SVG,
 * trông như sản phẩm thật, nhẹ và sắc nét ở mọi độ phân giải.
 */
export function HeroPreview() {
  return (
    <div className="relative rounded-2xl border bg-card shadow-2xl shadow-primary/10 ring-1 ring-black/5">
      {/* Thanh trình duyệt giả */}
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <span className="size-3 rounded-full bg-red-400" />
        <span className="size-3 rounded-full bg-amber-400" />
        <span className="size-3 rounded-full bg-emerald-400" />
        <div className="ml-3 flex-1 rounded-md bg-muted px-3 py-1 text-xs text-muted-foreground">
          app.centrank.com/dashboard
        </div>
      </div>

      <div className="flex">
        {/* Sidebar mini */}
        <div className="hidden w-40 shrink-0 flex-col gap-1 border-r p-3 sm:flex">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold">
            <LogoMark className="size-6" />
            Centrank
          </div>
          {[
            { icon: LayoutDashboard, label: "Tổng quan", active: true },
            { icon: Search, label: "Thứ hạng" },
            { icon: Sparkles, label: "Viết bài AI" },
          ].map((it) => (
            <div
              key={it.label}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs ${
                it.active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <it.icon className="size-3.5" />
              {it.label}
            </div>
          ))}
        </div>

        {/* Nội dung */}
        <div className="flex-1 space-y-4 p-4">
          {/* KPI tiles */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Clicks", value: "12.480", up: "8,2%" },
              { label: "Người dùng", value: "8.913", up: "3,1%" },
              { label: "Top 10", value: "37", up: "5" },
            ].map((k) => (
              <div key={k.label} className="rounded-lg border p-3">
                <div className="text-[10px] text-muted-foreground">
                  {k.label}
                </div>
                <div className="text-lg font-bold">{k.value}</div>
                <div className="flex items-center gap-0.5 text-[10px] font-medium text-emerald-500">
                  <ArrowUpRight className="size-3" />
                  {k.up}
                </div>
              </div>
            ))}
          </div>

          {/* Biểu đồ area SVG */}
          <div className="rounded-lg border p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium">Traffic 7 ngày</span>
              <span className="text-[10px] text-muted-foreground">
                Organic vs Paid
              </span>
            </div>
            <svg viewBox="0 0 320 90" className="h-24 w-full" fill="none">
              <defs>
                <linearGradient id="hp-area" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--brand-1)"
                    stopOpacity="0.35"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--brand-1)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
              <path
                d="M0 70 L45 55 L90 60 L135 38 L180 30 L225 18 L270 24 L320 10 L320 90 L0 90 Z"
                fill="url(#hp-area)"
              />
              <path
                d="M0 70 L45 55 L90 60 L135 38 L180 30 L225 18 L270 24 L320 10"
                stroke="var(--brand-1)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M0 82 L45 78 L90 80 L135 72 L180 74 L225 66 L270 70 L320 62"
                stroke="var(--chart-3)"
                strokeWidth="2"
                strokeDasharray="3 3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Keyword list */}
          <div className="space-y-2 rounded-lg border p-3">
            {[
              { t: "dịch vụ seo hà nội", p: 3, c: "+2" },
              { t: "phần mềm quản lý seo", p: 5, c: "+4" },
              { t: "viết bài chuẩn seo", p: 11, c: "+6" },
            ].map((k) => (
              <div
                key={k.t}
                className="flex items-center justify-between text-xs"
              >
                <span className="truncate text-muted-foreground">{k.t}</span>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-muted px-1.5 py-0.5 font-medium">
                    #{k.p}
                  </span>
                  <span className="w-6 font-medium text-emerald-500">
                    ▲{k.c}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Thẻ nổi "AI đang viết" */}
      <div className="absolute -bottom-5 -left-5 hidden animate-float items-center gap-2 rounded-xl border bg-card px-3 py-2 shadow-lg md:flex">
        <span className="grid size-8 place-items-center rounded-lg bg-brand-gradient text-white">
          <Sparkles className="size-4" />
        </span>
        <div className="text-xs">
          <div className="font-semibold">AI vừa viết xong</div>
          <div className="text-muted-foreground">Bài chuẩn SEO 1.200 từ</div>
        </div>
      </div>
    </div>
  );
}
