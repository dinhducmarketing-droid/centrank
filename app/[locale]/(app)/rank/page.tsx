import { PageHeader } from "@/components/page-header";
import { RankChart } from "@/components/rank-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Dữ liệu demo — thực tế lấy từ rank_snapshots (nguồn: Search Console).
const keywords = [
  { term: "dịch vụ seo hà nội", pos: 3, prev: 5, url: "/dich-vu-seo", clicks: 210 },
  { term: "thiết kế website", pos: 7, prev: 6, url: "/thiet-ke-web", clicks: 98 },
  { term: "phần mềm quản lý seo", pos: 5, prev: 9, url: "/phan-mem", clicks: 143 },
  { term: "viết bài chuẩn seo", pos: 11, prev: 17, url: "/blog/viet-bai", clicks: 64 },
  { term: "check thứ hạng từ khóa", pos: 2, prev: 2, url: "/rank", clicks: 320 },
];

const trend = [
  { date: "01/07", position: 9 },
  { date: "08/07", position: 7 },
  { date: "15/07", position: 6 },
  { date: "22/07", position: 4 },
  { date: "28/07", position: 3 },
];

function Delta({ pos, prev }: { pos: number; prev: number }) {
  const diff = prev - pos; // dương = tăng hạng
  if (diff === 0) return <span className="text-muted-foreground">—</span>;
  return (
    <span className={diff > 0 ? "text-emerald-600" : "text-red-500"}>
      {diff > 0 ? "▲" : "▼"} {Math.abs(diff)}
    </span>
  );
}

export default function RankPage() {
  return (
    <>
      <PageHeader
        title="Thứ hạng từ khóa"
        description="Vị trí trung bình từ Google Search Console, lưu lịch sử theo thời gian."
        action={<Button>Đồng bộ ngay</Button>}
      />

      <div className="mb-2 text-xs text-amber-600">
        * Dữ liệu demo. Kết nối Search Console để lấy thứ hạng thật.
      </div>

      <div className="mb-6 flex gap-2">
        <Input placeholder="Thêm từ khóa mới..." className="max-w-xs" />
        <Button variant="outline">Thêm</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Danh sách từ khóa</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Từ khóa</TableHead>
                  <TableHead className="w-20 text-center">Vị trí</TableHead>
                  <TableHead className="w-20 text-center">Thay đổi</TableHead>
                  <TableHead className="w-24 text-right">Clicks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {keywords.map((k) => (
                  <TableRow key={k.term}>
                    <TableCell>
                      <div className="font-medium">{k.term}</div>
                      <div className="text-xs text-muted-foreground">
                        {k.url}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">#{k.pos}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Delta pos={k.pos} prev={k.prev} />
                    </TableCell>
                    <TableCell className="text-right">{k.clicks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Xu hướng: “dịch vụ seo hà nội”
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RankChart data={trend} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
