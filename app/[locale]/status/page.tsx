import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalShell } from "@/components/legal-shell";
import { legalMetadata } from "@/lib/legal-meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return legalMetadata(locale, "statusTitle", "statusBody");
}

export default async function StatusPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <LegalShell title={t("statusTitle")}>
      <p className="inline-flex items-center gap-2 text-foreground">
        <span className="size-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
        {t("statusBody")}
      </p>
    </LegalShell>
  );
}
