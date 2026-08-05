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
