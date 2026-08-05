import { defineRouting } from "next-intl/routing";

/** 6 ngôn ngữ phổ biến toàn cầu. Tiếng Anh là mặc định. */
export const routing = defineRouting({
  locales: ["en", "vi", "es", "zh", "fr", "pt"],
  defaultLocale: "en",
  // Mặc định (en) không có tiền tố URL; các ngôn ngữ khác dạng /vi, /es...
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];

/** Tên hiển thị trong nút chọn ngôn ngữ. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
  es: "Español",
  zh: "中文",
  fr: "Français",
  pt: "Português",
};
