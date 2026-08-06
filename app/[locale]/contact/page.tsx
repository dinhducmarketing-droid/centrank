import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalShell } from "@/components/legal-shell";
import { legalMetadata } from "@/lib/legal-meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return legalMetadata(locale, "contactTitle", "contactBody");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Legal");

  return (
    <LegalShell title={t("contactTitle")}>
      <p>{t("contactBody")}</p>
      <p>
        <a
          href="mailto:lienhevinasite@gmail.com"
          className="text-primary underline-offset-4 hover:underline"
        >
          lienhevinasite@gmail.com
        </a>
      </p>
    </LegalShell>
  );
}
