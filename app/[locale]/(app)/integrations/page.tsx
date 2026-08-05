import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { isGoogleConfigured } from "@/lib/config";
import { Search, BarChart3, Megaphone } from "lucide-react";

export default function IntegrationsPage() {
  const googleReady = isGoogleConfigured();

  const items = [
    {
      key: "gsc",
      icon: Search,
      title: "Google Search Console",
      desc: "Thứ hạng từ khóa, click, impression. Nguồn dữ liệu chính cho rank tracker.",
      status: "available" as const,
    },
    {
      key: "ga4",
      icon: BarChart3,
      title: "Google Analytics 4",
      desc: "Traffic, người dùng, nguồn truy cập, chuyển đổi.",
      status: "phase2" as const,
    },
    {
      key: "ads",
      icon: Megaphone,
      title: "Google Ads",
      desc: "Chiến dịch, chi phí, CTR, conversions. (Cần developer token — giai đoạn sau.)",
      status: "phase3" as const,
    },
  ];

  return (
    <>
      <PageHeader
        title="Kết nối Google"
        description="Nối tài khoản Google một lần để đồng bộ dữ liệu về cổng."
      />

      {!googleReady && (
        <div className="mb-4 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
          ⚠️ Chưa cấu hình Google OAuth. Điền <code>GOOGLE_CLIENT_ID</code> và{" "}
          <code>GOOGLE_CLIENT_SECRET</code> trong <code>.env.local</code> để bật
          nút kết nối.
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {items.map((it) => (
          <Card key={it.key}>
            <CardHeader>
              <it.icon className="size-8 text-primary" />
              <CardTitle className="mt-2 text-base">{it.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{it.desc}</p>
              {it.status === "available" ? (
                <form action="/api/integrations/google/start" method="get">
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={!googleReady}
                  >
                    Kết nối
                  </Button>
                </form>
              ) : (
                <Badge variant="outline">
                  {it.status === "phase2" ? "Giai đoạn 2" : "Giai đoạn 3"}
                </Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
