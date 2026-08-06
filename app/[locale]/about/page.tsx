import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalShell } from "@/components/legal-shell";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <LegalShell title={t("aboutTitle")}>
      <p>{t("aboutBody")}</p>
    </LegalShell>
  );
}
