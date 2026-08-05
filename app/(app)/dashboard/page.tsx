import { PageHeader } from "@/components/page-header";
import { TrafficChart, type TrafficPoint } from "@/components/traffic-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, Users, DollarSign, TrendingUp } from "lucide-react";

// Dữ liệu demo — sẽ thay bằng dữ liệu thật từ Search Console / GA4 / Ads.
const kpis = [
  { label: "Clicks (GSC)", value: "12.480", delta: "+8,2%", icon: MousePointerClick },
  { label: "Người dùng (GA4)", value: "8.913", delta: "+3,1%", icon: Users },
  { label: "Chi phí Ads", value: "4,2tr", delta: "-1,4%", icon: DollarSign },
  { label: "Từ khóa top 10", value: "37", delta: "+5", icon: TrendingUp },
];

const trafficData: TrafficPoint[] = [
  { date: "T2", organic: 320, paid: 120 },
  { date: "T3", organic: 380, paid: 140 },
  { date: "T4", organic: 350, paid: 110 },
  { date: "T5", organic: 470, paid: 160 },
  { date: "T6", organic: 520, paid: 180 },
  { date: "T7", organic: 610, paid: 150 },
  { date: "CN", organic: 580, paid: 130 },
];

const topKeywords = [
  { term: "dịch vụ seo hà nội", pos: 3, change: +2 },
  { term: "thiết kế website", pos: 7, change: -1 },
  { term: "phần mềm quản lý seo", pos: 5, change: +4 },
  { term: "viết bài chuẩn seo", pos: 11, change: +6 },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Tổng quan"
        description="Số liệu tổng hợp từ các kênh Google của bạn."
      />

      <div className="mb-2 text-xs text-amber-600">
        * Đang hiển thị dữ liệu demo. Kết nối Google trong mục “Kết nối Google” để
        xem số liệu thật.
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {k.label}
              </CardTitle>
              <k.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{k.value}</div>
              <p className="text-xs text-muted-foreground">
                {k.delta} so với tuần trước
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Traffic: Organic vs Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <TrafficChart data={trafficData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Từ khóa nổi bật</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topKeywords.map((k) => (
              <div
                key={k.term}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <span className="truncate">{k.term}</span>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">#{k.pos}</Badge>
                  <span
                    className={
                      k.change >= 0 ? "text-emerald-600" : "text-red-500"
                    }
                  >
                    {k.change >= 0 ? "▲" : "▼"} {Math.abs(k.change)}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
