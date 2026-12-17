import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale, getMessages } from "next-intl/server";
import "../globals.css";
import { Toaster } from "@/components/ui/sonner";
import { routing } from "@/i18n/routing";

// Plus Jakarta Sans — tiêu đề (headlines) crisp, hình học
const fontDisplay = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
});

// Be Vietnam Pro — body & label, hiển thị dấu tiếng Việt chuẩn
const fontSans = Be_Vietnam_Pro({
  variable: "--font-sans-base",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
});

// JetBrains Mono — số liệu dạng bảng, URL, mã
const fontMono = JetBrains_Mono({
  variable: "--font-mono-base",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://centrank.com"),
  title: "Centrank — Unified SEO & Marketing Portal",
  description:
    "Bring Google Search Console, Analytics, Google Ads, keyword rank tracking and AI content into one single portal.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
          <Toaster richColors position="top-center" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
