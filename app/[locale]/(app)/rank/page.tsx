import { getTranslations, setRequestLocale } from "next-intl/server";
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

// Demo data — will be replaced by rank_snapshots (source: Search Console).
const keywords = [
  { term: "seo services", pos: 3, prev: 5, url: "/seo-services", clicks: 210 },
  { term: "website design", pos: 7, prev: 6, url: "/web-design", clicks: 98 },
  { term: "seo management software", pos: 5, prev: 9, url: "/software", clicks: 143 },
  { term: "seo content writing", pos: 11, prev: 17, url: "/blog/writing", clicks: 64 },
  { term: "keyword rank checker", pos: 2, prev: 2, url: "/rank", clicks: 320 },
];

const trend = [
  { date: "Jul 01", position: 9 },
  { date: "Jul 08", position: 7 },
  { date: "Jul 15", position: 6 },
  { date: "Jul 22", position: 4 },
  { date: "Jul 28", position: 3 },
];

function Delta({ pos, prev }: { pos: number; prev: number }) {
  const diff = prev - pos; // positive = moved up
  if (diff === 0) return <span className="text-muted-foreground">—</span>;
  return (
    <span className={diff > 0 ? "text-emerald-600" : "text-red-500"}>
      {diff > 0 ? "▲" : "▼"} {Math.abs(diff)}
    </span>
  );
}

export default async function RankPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Rank");

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("subtitle")}
        action={<Button>{t("syncNow")}</Button>}
      />

      <div className="mb-2 text-xs text-amber-600">{t("demoNote")}</div>

      <div className="mb-6 flex gap-2">
        <Input placeholder={t("addPlaceholder")} className="max-w-xs" />
        <Button variant="outline">{t("add")}</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("listTitle")}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("colKeyword")}</TableHead>
                  <TableHead className="w-20 text-center">
                    {t("colPosition")}
                  </TableHead>
                  <TableHead className="w-20 text-center">
                    {t("colChange")}
                  </TableHead>
                  <TableHead className="w-24 text-right">
                    {t("colClicks")}
                  </TableHead>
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
            <CardTitle className="text-base">{t("trendTitle")}</CardTitle>
          </CardHeader>
          <CardContent>
            <RankChart data={trend} name={t("position")} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
