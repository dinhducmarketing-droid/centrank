import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { RankChart } from "@/components/rank-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getRankData } from "@/lib/google/dashboard";

export const dynamic = "force-dynamic";

const demoRows: {
  term: string;
  pos: number;
  clicks: number;
  impressions: number | null;
}[] = [
  { term: "seo services", pos: 3, clicks: 210, impressions: null },
  { term: "website design", pos: 7, clicks: 98, impressions: null },
  { term: "seo management software", pos: 5, clicks: 143, impressions: null },
  { term: "seo content writing", pos: 11, clicks: 64, impressions: null },
  { term: "keyword rank checker", pos: 2, clicks: 320, impressions: null },
];

const demoTrend = [
  { date: "Jul 01", position: 9 },
  { date: "Jul 08", position: 7 },
  { date: "Jul 15", position: 6 },
  { date: "Jul 22", position: 4 },
  { date: "Jul 28", position: 3 },
];

const nf = (n: number) => n.toLocaleString("en-US");

export default async function RankPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Rank");

  const data = await getRankData();
  const isReal = data !== null;

  const rows = data
    ? data.rows.map((r) => ({
        term: r.term,
        pos: Math.round(r.position),
        clicks: r.clicks,
        impressions: r.impressions as number | null,
      }))
    : demoRows;
  const trend = data ? data.trend : demoTrend;

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("subtitle")}
        action={
          isReal ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-success-fg">
              <span className="size-1.5 rounded-full bg-success" />
              {t("realNote")}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-bg px-2.5 py-1 text-xs font-semibold text-warning-fg">
              {t("demoNote")}
            </span>
          )
        }
      />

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
                  <TableHead className="w-24 text-right">
                    {t("colClicks")}
                  </TableHead>
                  <TableHead className="w-24 text-right">
                    {t("colImpressions")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center text-sm text-muted-foreground"
                    >
                      —
                    </TableCell>
                  </TableRow>
                )}
                {rows.map((k) => (
                  <TableRow key={k.term}>
                    <TableCell className="font-medium">{k.term}</TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant="secondary"
                        className="font-mono tabular-nums"
                      >
                        #{k.pos}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {nf(k.clicks)}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums text-muted-foreground">
                      {k.impressions === null ? "—" : nf(k.impressions)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("position")}</CardTitle>
          </CardHeader>
          <CardContent>
            <RankChart data={trend} name={t("position")} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
