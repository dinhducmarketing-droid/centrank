import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

/** Tạo metadata (title/description theo ngôn ngữ) cho các trang thông tin/pháp lý. */
export async function legalMetadata(
  locale: string,
  titleKey: string,
  descKey?: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Legal" });
  return {
    title: `${t(titleKey)} · Centrank`,
    description: descKey ? t(descKey) : undefined,
  };
}
