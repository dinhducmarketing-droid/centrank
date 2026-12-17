import { createClient } from "@/lib/supabase/server";
import type { Project, IntegrationType } from "@/lib/types";

/**
 * Truy vấn liên quan tới project + tích hợp của người dùng hiện tại.
 * Dùng client theo session (RLS) — user chỉ thấy dữ liệu của tổ chức mình.
 * Mọi hàm bọc try/catch: lỗi/khi chưa cấu hình → trả về null thay vì ném.
 */

/** org_id của user hiện tại (org đầu tiên user là thành viên). */
export async function getCurrentOrgId(): Promise<string | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data } = await supabase
      .from("org_members")
      .select("org_id")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    return (data?.org_id as string | undefined) ?? null;
  } catch {
    return null;
  }
}

/** Project đầu tiên của org; nếu chưa có thì tạo 1 project mặc định. */
export async function getOrCreateDefaultProject(): Promise<Project | null> {
  try {
    const supabase = await createClient();
    const orgId = await getCurrentOrgId();
    if (!orgId) return null;

    const { data: existing } = await supabase
      .from("projects")
      .select("*")
      .eq("org_id", orgId)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (existing) return existing as Project;

    const { data: created, error } = await supabase
      .from("projects")
      .insert({ org_id: orgId, name: "Website của tôi", domain: "" })
      .select("*")
      .single();
    if (error) return null;
    return created as Project;
  } catch {
    return null;
  }
}

export interface IntegrationRow {
  id: string;
  project_id: string;
  type: IntegrationType;
  status: string;
  account_label: string | null;
  meta: {
    sites?: string[];
    selectedSite?: string;
    property?: string;
  } | null;
  created_at: string;
}

/**
 * Tích hợp của loại `type` cho một project. Nếu không truyền `projectId`
 * thì dùng project đầu tiên của org (giữ hành vi cũ).
 */
export async function getIntegration(
  type: IntegrationType,
  projectId?: string | null,
): Promise<IntegrationRow | null> {
  try {
    const supabase = await createClient();

    let pid = projectId ?? null;
    if (!pid) {
      const orgId = await getCurrentOrgId();
      if (!orgId) return null;
      const { data: project } = await supabase
        .from("projects")
        .select("id")
        .eq("org_id", orgId)
        .order("created_at", { ascending: true })
        .limit(1)
        .maybeSingle();
      if (!project) return null;
      pid = project.id as string;
    }

    const { data } = await supabase
      .from("integrations")
      .select("id, project_id, type, status, account_label, meta, created_at")
      .eq("project_id", pid)
      .eq("type", type)
      .maybeSingle();
    return (data as IntegrationRow | null) ?? null;
  } catch {
    return null;
  }
}

export interface ProjectWithStatus {
  id: string;
  name: string;
  domain: string;
  connected: boolean; // đã kết nối Google Search Console chưa
  ga4Connected: boolean; // đã kết nối Google Analytics 4 chưa
}

/** Danh sách website của org hiện tại, kèm trạng thái kết nối GSC + GA4. */
export async function listProjects(): Promise<ProjectWithStatus[]> {
  try {
    const supabase = await createClient();
    const orgId = await getCurrentOrgId();
    if (!orgId) return [];

    const { data: projects } = await supabase
      .from("projects")
      .select("id, name, domain")
      .eq("org_id", orgId)
      .order("created_at", { ascending: true });

    const list = (projects ?? []) as {
      id: string;
      name: string;
      domain: string;
    }[];
    if (list.length === 0) return [];

    const ids = list.map((p) => p.id);
    const { data: integs } = await supabase
      .from("integrations")
      .select("project_id, type")
      .in("type", ["gsc", "ga4"])
      .in("project_id", ids);

    const gsc = new Set<string>();
    const ga4 = new Set<string>();
    for (const i of (integs ?? []) as { project_id: string; type: string }[]) {
      if (i.type === "gsc") gsc.add(i.project_id);
      else if (i.type === "ga4") ga4.add(i.project_id);
    }
    return list.map((p) => ({
      ...p,
      connected: gsc.has(p.id),
      ga4Connected: ga4.has(p.id),
    }));
  } catch {
    return [];
  }
}
