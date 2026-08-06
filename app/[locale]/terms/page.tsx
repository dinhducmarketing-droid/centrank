import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalShell } from "@/components/legal-shell";
import { legalMetadata } from "@/lib/legal-meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return legalMetadata(locale, "termsTitle", "termsIntro");
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");
  const body = t.raw("termsBody") as string[];

  return (
    <LegalShell title={t("termsTitle")}>
      <p className="text-foreground">{t("termsIntro")}</p>
      {body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </LegalShell>
  );
}
