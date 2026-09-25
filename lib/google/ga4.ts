import { google } from "googleapis";
import { getAuthedClient } from "./oauth";

/**
 * Property GA4 đầu tiên user có quyền (dạng "properties/123456").
 * Dùng Analytics Admin API. Trả null nếu không có property nào.
 */
export async function getFirstGa4Property(
  refreshToken: string,
): Promise<{ property: string; label: string } | null> {
  const auth = getAuthedClient(refreshToken);
  const admin = google.analyticsadmin({ version: "v1beta", auth });
  const res = await admin.accountSummaries.list({ pageSize: 200 });
  const summaries = res.data.accountSummaries ?? [];
  for (const acc of summaries) {
    const props = acc.propertySummaries ?? [];
    if (props.length > 0) {
      const p = props[0];
      return {
        property: p.property ?? "",
        label: p.displayName ?? p.property ?? "GA4",
      };
    }
  }
  return null;
}

export interface Ga4Metrics {
  users: number;
  sessions: number;
}

/** Users + sessions trong `days` ngày gần nhất (GA4 Data API). */
export async function getGa4Metrics(
  refreshToken: string,
  property: string,
  days = 28,
): Promise<Ga4Metrics> {
  const auth = getAuthedClient(refreshToken);
  const data = google.analyticsdata({ version: "v1beta", auth });
  const res = await data.properties.runReport({
    property,
    requestBody: {
      dateRanges: [{ startDate: `${days}daysAgo`, endDate: "today" }],
      metrics: [{ name: "totalUsers" }, { name: "sessions" }],
    },
  });
  const vals = res.data.rows?.[0]?.metricValues ?? [];
  return {
    users: Math.round(Number(vals[0]?.value ?? 0)),
    sessions: Math.round(Number(vals[1]?.value ?? 0)),
  };
}
