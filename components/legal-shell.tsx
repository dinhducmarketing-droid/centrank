import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

/** Khung trang thông tin/pháp lý dùng chung (header tối giản + nội dung). */
export async function LegalShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const t = await getTranslations("Legal");
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <LogoMark className="size-7" />
            Centrank
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link
              href="/"
              className="flex items-center gap-1 rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {t("backHome")}
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-14">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("updated")}</p>
        <div className="mt-8 space-y-4 leading-relaxed text-muted-foreground">
          {children}
        </div>
      </main>
    </div>
  );
}
