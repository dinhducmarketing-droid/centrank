import { google } from "googleapis";
import { getAuthedClient } from "./oauth";

/** Danh sách site (property) mà user có quyền trong Search Console. */
export async function listSites(refreshToken: string) {
  const auth = getAuthedClient(refreshToken);
  const webmasters = google.webmasters({ version: "v3", auth });
  const res = await webmasters.sites.list();
  return res.data.siteEntry ?? [];
}

export interface QueryRankRow {
  keys: string[]; // [query] hoặc [query, page]
  clicks: number;
  impressions: number;
  ctr: number;
  position: number; // vị trí trung bình
}

/**
 * Lấy dữ liệu Search Analytics theo từ khóa (query) trong khoảng ngày.
 * position = vị trí trung bình (đây là nguồn "thứ hạng" cho MVP).
 */
export async function querySearchAnalytics(opts: {
  refreshToken: string;
  siteUrl: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;
  dimensions?: string[]; // vd: ["query"] hoặc ["query", "page"]
  rowLimit?: number;
}): Promise<QueryRankRow[]> {
  const auth = getAuthedClient(opts.refreshToken);
  const webmasters = google.webmasters({ version: "v3", auth });

  const res = await webmasters.searchanalytics.query({
    siteUrl: opts.siteUrl,
    requestBody: {
      startDate: opts.startDate,
      endDate: opts.endDate,
      dimensions: opts.dimensions ?? ["query"],
      rowLimit: opts.rowLimit ?? 250,
    },
  });

  return (res.data.rows ?? []) as QueryRankRow[];
}

export interface GscSummary {
  clicks: number;
  impressions: number;
  avgPosition: number;
  top10: number; // số từ khóa có vị trí trung bình <= 10
  daily: { date: string; clicks: number; impressions: number }[];
  topQueries: { query: string; clicks: number; position: number }[];
}

/** YYYY-MM-DD theo giờ UTC. */
function ymd(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/**
 * Tổng hợp số liệu Search Console cho 1 site trong `days` ngày gần nhất.
 * GSC trễ ~2 ngày nên endDate = hôm nay - 2.
 */
export async function getGscSummary(
  refreshToken: string,
  siteUrl: string,
  days = 28,
): Promise<GscSummary> {
  const auth = getAuthedClient(refreshToken);
  const webmasters = google.webmasters({ version: "v3", auth });

  const end = new Date();
  end.setUTCDate(end.getUTCDate() - 2);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (days - 1));
  const startDate = ymd(start);
  const endDate = ymd(end);

  const q = (dimensions: string[], rowLimit = 25000) =>
    webmasters.searchanalytics.query({
      siteUrl,
      requestBody: { startDate, endDate, dimensions, rowLimit },
    });

  const [totalsRes, dailyRes, queriesRes] = await Promise.all([
    q([], 1),
    q(["date"]),
    q(["query"], 200),
  ]);

  const totals = totalsRes.data.rows?.[0];
  const daily = (dailyRes.data.rows ?? []).map((r) => ({
    date: r.keys?.[0] ?? "",
    clicks: r.clicks ?? 0,
    impressions: r.impressions ?? 0,
  }));
  const queries = (queriesRes.data.rows ?? []).map((r) => ({
    query: r.keys?.[0] ?? "",
    clicks: r.clicks ?? 0,
    position: r.position ?? 0,
  }));
  const top10 = queries.filter((x) => x.position > 0 && x.position <= 10).length;

  return {
    clicks: Math.round(totals?.clicks ?? 0),
    impressions: Math.round(totals?.impressions ?? 0),
    avgPosition: Number((totals?.position ?? 0).toFixed(1)),
    top10,
    daily,
    topQueries: queries.slice(0, 6),
  };
}

export interface GscRankView {
  rows: {
    term: string;
    position: number;
    clicks: number;
    impressions: number;
  }[];
  trend: { date: string; position: number }[];
}

/** Bảng thứ hạng (theo từ khóa) + xu hướng vị trí trung bình theo ngày. */
export async function getGscRankRows(
  refreshToken: string,
  siteUrl: string,
  days = 28,
): Promise<GscRankView> {
  const auth = getAuthedClient(refreshToken);
  const webmasters = google.webmasters({ version: "v3", auth });

  const end = new Date();
  end.setUTCDate(end.getUTCDate() - 2);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (days - 1));
  const startDate = ymd(start);
  const endDate = ymd(end);

  const q = (dimensions: string[], rowLimit = 25000) =>
    webmasters.searchanalytics.query({
      siteUrl,
      requestBody: { startDate, endDate, dimensions, rowLimit },
    });

  const [queriesRes, dateRes] = await Promise.all([q(["query"], 50), q(["date"])]);

  const rows = (queriesRes.data.rows ?? []).slice(0, 15).map((r) => ({
    term: r.keys?.[0] ?? "",
    position: Number((r.position ?? 0).toFixed(1)),
    clicks: Math.round(r.clicks ?? 0),
    impressions: Math.round(r.impressions ?? 0),
  }));
  const trend = (dateRes.data.rows ?? []).map((r) => ({
    date: (r.keys?.[0] ?? "").slice(5),
    position: Number((r.position ?? 0).toFixed(1)),
  }));

  return { rows, trend };
}
