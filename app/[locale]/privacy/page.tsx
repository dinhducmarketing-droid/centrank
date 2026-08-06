import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalShell } from "@/components/legal-shell";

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
