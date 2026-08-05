/** Các kiểu dữ liệu dùng chung trong toàn app. */

export type IntegrationType = "gsc" | "ga4" | "google_ads";

export type IntegrationStatus = "connected" | "expired" | "error";

export interface Project {
  id: string;
  org_id: string;
  domain: string;
  name: string;
  country: string; // vd: "vn"
  language: string; // vd: "vi"
  created_at: string;
}

export interface Integration {
  id: string;
  project_id: string;
  type: IntegrationType;
  status: IntegrationStatus;
  account_label: string | null; // vd: email Google hoặc property id
  created_at: string;
}

export interface Keyword {
  id: string;
  project_id: string;
  term: string;
  location: string; // vd: "Vietnam"
  device: "desktop" | "mobile";
  created_at: string;
}

export interface RankSnapshot {
  id: string;
  keyword_id: string;
  position: number | null; // vị trí trung bình (từ Search Console)
  url: string | null;
  clicks: number | null;
  impressions: number | null;
  checked_at: string;
}

export type ArticleStatus = "draft" | "reviewing" | "published";

export interface Article {
  id: string;
  project_id: string;
  title: string;
  keywords: string[];
  meta_description: string | null;
  body: string; // markdown
  status: ArticleStatus;
  created_at: string;
  updated_at: string;
}

/** Gói cước SaaS. */
export type PlanTier = "free" | "pro" | "agency";

export interface PlanLimits {
  maxProjects: number;
  maxKeywords: number;
  maxArticlesPerMonth: number;
}

export const PLAN_LIMITS: Record<PlanTier, PlanLimits> = {
  free: { maxProjects: 1, maxKeywords: 20, maxArticlesPerMonth: 5 },
  pro: { maxProjects: 10, maxKeywords: 500, maxArticlesPerMonth: 100 },
  agency: { maxProjects: 100, maxKeywords: 5000, maxArticlesPerMonth: 1000 },
};
