import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, localeNames, type Locale } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { HeroPreview } from "@/components/hero-preview";
import { LogoMark } from "@/components/logo";
import {
  BarChart3,
  Search,
  Sparkles,
  Plug,
  Check,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Megaphone,
  FileText,
} from "lucide-react";

const localeFlags: Record<Locale, string> = {
  en: "🇬🇧",
  vi: "🇻🇳",
  es: "🇪🇸",
  zh: "🇨🇳",
  fr: "🇫🇷",
  pt: "🇵🇹",
};

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const integrations = [
    { icon: Search, name: "Search Console" },
    { icon: BarChart3, name: "Analytics" },
    { icon: Megaphone, name: "Google Ads" },
    { icon: FileText, name: "WordPress" },
  ];

  const features = [
    { icon: Plug, title: t("Features.f1Title"), desc: t("Features.f1Desc"), span: "md:col-span-2" },
    { icon: Search, title: t("Features.f2Title"), desc: t("Features.f2Desc"), span: "" },
    { icon: Sparkles, title: t("Features.f3Title"), desc: t("Features.f3Desc"), span: "" },
    { icon: BarChart3, title: t("Features.f4Title"), desc: t("Features.f4Desc"), span: "md:col-span-2" },
  ];

  const stats = [
    { icon: Globe, value: t("Stats.s1Value"), label: t("Stats.s1Label") },
    { icon: Search, value: t("Stats.s2Value"), label: t("Stats.s2Label") },
    { icon: Zap, value: t("Stats.s3Value"), label: t("Stats.s3Label") },
    { icon: ShieldCheck, value: t("Stats.s4Value"), label: t("Stats.s4Label") },
  ];

  const steps = [
    { n: "01", title: t("How.step1Title"), desc: t("How.step1Desc") },
    { n: "02", title: t("How.step2Title"), desc: t("How.step2Desc") },
    { n: "03", title: t("How.step3Title"), desc: t("How.step3Desc") },
  ];

  const plans = [
    { name: t("Pricing.freeName"), price: "$0", suffix: "", desc: t("Pricing.freeDesc"), features: t.raw("Pricing.freeFeatures") as string[], cta: t("Pricing.freeCta"), highlight: false },
    { name: t("Pricing.proName"), price: "$19", suffix: "/mo", desc: t("Pricing.proDesc"), features: t.raw("Pricing.proFeatures") as string[], cta: t("Pricing.proCta"), highlight: true },
    { name: t("Pricing.agencyName"), price: "$49", suffix: "/mo", desc: t("Pricing.agencyDesc"), features: t.raw("Pricing.agencyFeatures") as string[], cta: t("Pricing.agencyCta"), highlight: false },
  ];

  const faqs = [
    { q: t("Faq.q1"), a: t("Faq.a1") },
    { q: t("Faq.q2"), a: t("Faq.a2") },
    { q: t("Faq.q3"), a: t("Faq.a3") },
    { q: t("Faq.q4"), a: t("Faq.a4") },
  ];

  return (
    <div className="flex flex-col">
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-50 border-b bg-background/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold">
            <LogoMark className="size-8" />
            Centrank
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">{t("Nav.features")}</a>
            <a href="#how" className="transition-colors hover:text-foreground">{t("Nav.how")}</a>
            <a href="#pricing" className="transition-colors hover:text-foreground">{t("Nav.pricing")}</a>
            <a href="#faq" className="transition-colors hover:text-foreground">{t("Nav.faq")}</a>
          </nav>
          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
            <Link href="/login" className="hidden sm:block">
              <Button variant="ghost">{t("Nav.login")}</Button>
            </Link>
            <Link href="/signup">
              <Button>{t("Nav.signup")}</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* ===== Hero (centered) ===== */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-aurora opacity-70" />
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)] opacity-40" />

        <div className="relative mx-auto max-w-3xl px-4 pt-24 pb-12 text-center lg:pt-32">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-sm text-muted-foreground backdrop-blur animate-fade-up">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {t("Hero.badge")}
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight animate-fade-up [animation-delay:60ms] sm:text-6xl lg:text-7xl">
            {t("Hero.title1")}
            <br />
            <span className="text-gradient">{t("Hero.title2")}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground animate-fade-up [animation-delay:120ms]">
            {t("Hero.subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 animate-fade-up [animation-delay:180ms]">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                {t("Hero.ctaPrimary")} <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline">{t("Hero.ctaSecondary")}</Button>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground animate-fade-up [animation-delay:240ms]">
            <span className="flex items-center gap-1.5"><Check className="size-4 text-primary" /> {t("Hero.trust1")}</span>
            <span className="flex items-center gap-1.5"><Check className="size-4 text-primary" /> {t("Hero.trust2")}</span>
            <span className="flex items-center gap-1.5"><Check className="size-4 text-primary" /> {t("Hero.trust3")}</span>
          </div>
        </div>

        {/* Product screenshot */}
        <div className="relative mx-auto max-w-5xl px-4 pb-16">
          <div className="pointer-events-none absolute left-1/2 top-10 -z-0 h-[380px] w-[760px] -translate-x-1/2 glow opacity-50" />
          <div className="relative animate-fade-up [animation-delay:300ms]">
            <HeroPreview />
          </div>
        </div>

        {/* Works-with strip */}
        <div className="border-y bg-muted/30">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between">
            <span className="text-sm font-medium text-muted-foreground">
              {t("Landing.worksWith")}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {integrations.map((it) => (
                <span
                  key={it.name}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-sm font-medium"
                >
                  <it.icon className="size-4 text-primary" />
                  {it.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Stats band ===== */}
      <section className="border-b">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                <s.icon className="size-5" />
              </span>
              <div>
                <div className="text-xl font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Features ===== */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">{t("Features.label")}</div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{t("Features.title")}</h2>
          <p className="mt-3 text-muted-foreground">{t("Features.subtitle")}</p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className={f.span}>
              <div className="group h-full rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
                <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                  <f.icon className="size-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section id="how" className="border-y bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">{t("How.label")}</div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{t("How.title")}</h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="relative h-full rounded-2xl border bg-card p-6">
                  <div className="text-4xl font-black text-gradient">{s.n}</div>
                  <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Global / multilingual band ===== */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border bg-card p-8 sm:p-14">
            <div className="pointer-events-none absolute inset-0 bg-aurora opacity-40" />
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <div className="text-sm font-semibold uppercase tracking-wider text-primary">{t("Landing.globalLabel")}</div>
                <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{t("Landing.globalTitle")}</h2>
                <p className="mt-4 max-w-lg text-muted-foreground">{t("Landing.globalSubtitle")}</p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-gradient px-4 py-1.5 text-sm font-medium text-white">
                  <Globe className="size-4" /> {t("Landing.languagesNote")}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {routing.locales.map((l) => (
                  <div
                    key={l}
                    className="flex items-center gap-2 rounded-xl border bg-background/70 px-3 py-3 text-sm font-medium backdrop-blur"
                  >
                    <span className="text-xl leading-none">{localeFlags[l]}</span>
                    {localeNames[l]}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===== Pricing ===== */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">{t("Pricing.label")}</div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{t("Pricing.title")}</h2>
          <p className="mt-3 text-muted-foreground">{t("Pricing.subtitle")}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <div className={`relative flex h-full flex-col rounded-2xl border p-6 ${p.highlight ? "ring-gradient border-transparent bg-card shadow-xl shadow-primary/10" : "bg-card"}`}>
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-xs font-medium text-white shadow">
                    {t("Pricing.popular")}
                  </span>
                )}
                <div className="text-lg font-semibold">{p.name}</div>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-bold">{p.price}</span>
                  <span className="mb-1 text-muted-foreground">{p.suffix}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent text-primary">
                        <Check className="size-3" />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className="mt-8">
                  <Button className="w-full" size="lg" variant={p.highlight ? "default" : "outline"}>{p.cta}</Button>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="border-y bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-24">
          <Reveal className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("Faq.title")}</h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 70}>
                <details className="group rounded-xl border bg-card p-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
                    {f.q}
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border text-muted-foreground transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Final CTA ===== */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-8 py-16 text-center text-white shadow-2xl shadow-primary/20">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("Cta.title")}</h2>
              <p className="mx-auto mt-3 max-w-xl text-white/80">{t("Cta.subtitle")}</p>
              <Link href="/signup" className="mt-8 inline-block">
                <Button size="lg" className="gap-2 bg-white text-primary hover:bg-white/90">
                  {t("Cta.button")} <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-bold">
              <LogoMark className="size-8" />
              Centrank
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">{t("Footer.tagline")}</p>
          </div>
          <FooterCol title={t("Footer.product")} links={[t("Footer.linkFeatures"), t("Footer.linkPricing"), t("Footer.linkDashboard"), t("Footer.linkConnect")]} />
          <FooterCol title={t("Footer.resources")} links={[t("Footer.linkGuide"), t("Footer.linkBlog"), t("Footer.linkStatus"), t("Footer.linkContact")]} />
          <FooterCol title={t("Footer.company")} links={[t("Footer.linkAbout"), t("Footer.linkTerms"), t("Footer.linkPrivacy")]} />
        </div>
        <div className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-muted-foreground">{t("Footer.copyright")}</div>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="text-sm font-semibold">{title}</div>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition-colors hover:text-foreground">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
