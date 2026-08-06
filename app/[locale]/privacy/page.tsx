import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalShell } from "@/components/legal-shell";
import { legalMetadata } from "@/lib/legal-meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return legalMetadata(locale, "privacyTitle", "privacyIntro");
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");
  const body = t.raw("privacyBody") as string[];

  return (
    <LegalShell title={t("privacyTitle")}>
      <p className="text-foreground">{t("privacyIntro")}</p>
      {body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </LegalShell>
  );
}
