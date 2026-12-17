import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/logo";
import { CheckCircle2 } from "lucide-react";

export default async function AuthLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Auth");
  const points = [t("point1"), t("point2"), t("point3")];

  return (
    <div className="grid flex-1 lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#101828] p-10 text-slate-100 lg:flex">
        <Link href="/" className="relative z-10 w-fit">
          <Logo className="text-white" markClassName="size-9" />
        </Link>
        <div className="relative z-10 max-w-md">
          <h2 className="font-heading text-2xl font-bold leading-snug text-white">
            {t("brandTagline")}
          </h2>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-2.5 text-sm text-slate-300"
              >
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-cyan-400"
                  aria-hidden="true"
                />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative z-10 font-mono text-xs text-slate-500">
          centrank.com
        </p>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
          aria-hidden="true"
        />
      </aside>

      {/* Form column */}
      <div className="flex flex-col">
        <div className="flex items-center justify-center p-6 lg:hidden">
          <Link href="/">
            <Logo markClassName="size-8" />
          </Link>
        </div>
        <main className="flex flex-1 items-center justify-center p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
