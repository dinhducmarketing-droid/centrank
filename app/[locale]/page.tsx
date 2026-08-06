import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { SiteHeader } from "@/components/site-header";
import { DashboardMockup } from "@/components/home/dashboard-mockup";
import { ProductTabs } from "@/components/home/product-tabs";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/logo";
import {
  LayoutDashboard,
  Search,
  BarChart3,
  Megaphone,
  Sparkles,
  Globe,
  FileText,
  Check,
  X,
  ArrowRight,
  ShieldCheck,
  Lock,
  KeyRound,
  EyeOff,
  Boxes,
  Unplug,
  UserCog,
  Building2,
  Users,
  Briefcase,
  HelpCircle,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  const path = locale === routing.defaultLocale ? "/" : `/${locale}`;

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: path,
      languages: {
        en: "/",
        vi: "/vi",
        es: "/es",
        zh: "/zh",
        fr: "/fr",
        pt: "/pt",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Centrank",
      url: path,
      title: t("title"),
      description: t("description"),
      locale,
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const h = await getTranslations("Home");
  const pr = await getTranslations("Pricing");

  const integrations = [
    { icon: Search, name: "Google Search Console" },
    { icon: BarChart3, name: "Google Analytics 4" },
    { icon: Megaphone, name: "Google Ads" },
    { icon: FileText, name: "WordPress" },
    { icon: Sparkles, name: "Centrank AI" },
  ];

  const features = [
    { icon: LayoutDashboard, title: h("features.f1Title"), desc: h("features.f1Desc"), span: "md:col-span-2", soon: false },
    { icon: Search, title: h("features.f2Title"), desc: h("features.f2Desc"), span: "", soon: false },
    { icon: BarChart3, title: h("features.f3Title"), desc: h("features.f3Desc"), span: "", soon: false },
    { icon: Megaphone, title: h("features.f4Title"), desc: h("features.f4Desc"), span: "", soon: true },
    { icon: Sparkles, title: h("features.f5Title"), desc: h("features.f5Desc"), span: "", soon: false },
    { icon: Globe, title: h("features.f6Title"), desc: h("features.f6Desc"), span: "md:col-span-2", soon: false },
  ];

  const before = [1, 2, 3, 4, 5].map((n) => h(`problem.before${n}`));
  const after = [1, 2, 3, 4, 5].map((n) => h(`problem.after${n}`));
  const answers = [1, 2, 3, 4, 5, 6, 7].map((n) => h(`answers.q${n}`));

  const audiences = [
    { icon: Building2, title: h("audiences.ownerTitle"), items: [1, 2, 3].map((n) => h(`audiences.owner${n}`)) },
    { icon: Users, title: h("audiences.teamTitle"), items: [1, 2, 3].map((n) => h(`audiences.team${n}`)) },
    { icon: Briefcase, title: h("audiences.agencyTitle"), items: [1, 2, 3].map((n) => h(`audiences.agency${n}`)) },
  ];

  const steps = [1, 2, 3].map((n) => ({
    n: `0${n}`,
    title: h(`steps.step${n}Title`),
    desc: h(`steps.step${n}Desc`),
  }));

  const securityIcons = [Lock, EyeOff, KeyRound, ShieldCheck, Boxes, Unplug, ShieldCheck, UserCog];
  const security = [1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => ({
    icon: securityIcons[i],
    text: h(`security.s${n}`),
  }));

  const plans = [
    { name: pr("freeName"), price: "$0", suffix: "", audience: h("pricing.audienceFree"), features: pr.raw("freeFeatures") as string[], cta: pr("freeCta"), highlight: false },
    { name: pr("proName"), price: "$19", suffix: h("pricing.perMonth"), audience: h("pricing.audiencePro"), features: pr.raw("proFeatures") as string[], cta: pr("proCta"), highlight: true },
    { name: pr("agencyName"), price: "$49", suffix: h("pricing.perMonth"), audience: h("pricing.audienceAgency"), features: pr.raw("agencyFeatures") as string[], cta: pr("agencyCta"), highlight: false },
  ];

  const faqs = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
    q: h(`faq.q${n}`),
    a: h(`faq.a${n}`),
  }));

  const jsonLd = [
    { "@context": "https://schema.org", "@type": "Organization", name: "Centrank", url: "https://centrank.com", logo: "https://centrank.com/brand/centrank-mark-512.png" },
    { "@context": "https://schema.org", "@type": "WebSite", name: "Centrank", url: "https://centrank.com" },
    { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Centrank", applicationCategory: "BusinessApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" className="overflow-x-clip">
        {/* ===== Hero ===== */}
        <section className="relative overflow-hidden border-b">
          <div className="pointer-events-none absolute inset-0 bg-aurora opacity-70" />
          <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_60%)] opacity-40" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8 lg:py-24">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-sm text-muted-foreground backdrop-blur">
                <span className="size-2 rounded-full bg-brand-gradient" />
                {h("hero.badge")}
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                {h("hero.title")}
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                {h("hero.subtitle")}
              </p>
              <p className="mt-3 max-w-xl font-medium text-foreground">
                {h("hero.value")}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/signup">
                  <Button size="lg" className="gap-2">
                    {h("hero.ctaPrimary")} <ArrowRight className="size-4" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" variant="outline">
                    {h("hero.ctaSecondary")}
                  </Button>
                </Link>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                {["trust1", "trust2", "trust3"].map((k) => (
                  <li key={k} className="flex items-center gap-1.5">
                    <Check className="size-4 text-primary" aria-hidden="true" />
                    {h(`hero.${k}`)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-fade-up [animation-delay:150ms]">
              <div className="pointer-events-none absolute -right-10 top-10 -z-0 hidden h-[360px] w-[520px] glow opacity-40 lg:block" />
              <DashboardMockup />
            </div>
          </div>
        </section>

        {/* ===== Integrations ===== */}
        <section className="border-b bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-10">
            <p className="text-center text-sm font-medium text-muted-foreground">
              {h("integrations.title")}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {integrations.map((it) => (
                <span
                  key={it.name}
                  className="inline-flex items-center gap-2 rounded-full border bg-background px-3.5 py-2 text-sm font-medium"
                >
                  <it.icon className="size-4 text-primary" aria-hidden="true" />
                  {it.name}
                </span>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              {h("integrations.note")}
            </p>
          </div>
        </section>

        {/* ===== Problem / Solution ===== */}
        <section className="mx-auto max-w-6xl px-4 py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {h("problem.title")}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border bg-card p-6">
                <div className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                  <X className="size-4 text-red-500" aria-hidden="true" />
                  {h("problem.beforeTitle")}
                </div>
                <ul className="space-y-3">
                  {before.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <X className="mt-0.5 size-4 shrink-0 text-red-400" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="ring-gradient h-full rounded-2xl border-transparent bg-card p-6 shadow-lg shadow-primary/5">
                <div className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  <Check className="size-4" aria-hidden="true" />
                  {h("problem.afterTitle")}
                </div>
                <ul className="space-y-3">
                  {after.map((a) => (
                    <li key={a} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== Features (bento) ===== */}
        <section id="features" className="border-y bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-24">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {h("features.title")}
              </h2>
              <p className="mt-3 text-muted-foreground">{h("features.subtitle")}</p>
            </Reveal>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={i * 70} className={f.span}>
                  <div className="group h-full rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
                    <div className="flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                        <f.icon className="size-6" aria-hidden="true" />
                      </span>
                      {f.soon && (
                        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                          {h("tabs.comingSoon")}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Product tabs ===== */}
        <section className="mx-auto max-w-6xl px-4 py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {h("tabs.title")}
            </h2>
            <p className="mt-3 text-muted-foreground">{h("tabs.subtitle")}</p>
          </Reveal>
          <div className="mt-12">
            <ProductTabs />
          </div>
        </section>

        {/* ===== Answers ===== */}
        <section id="answers" className="border-y bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-24">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {h("answers.title")}
              </h2>
              <p className="mt-3 text-muted-foreground">{h("answers.subtitle")}</p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {answers.map((q, i) => (
                <Reveal key={q} delay={i * 60}>
                  <div className="flex h-full items-start gap-3 rounded-xl border bg-card p-5">
                    <HelpCircle className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-sm font-medium">{q}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Audiences ===== */}
        <section id="audiences" className="mx-auto max-w-6xl px-4 py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {h("audiences.title")}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 90}>
                <div className="h-full rounded-2xl border bg-card p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-gradient text-white">
                    <a.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {a.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== How it works ===== */}
        <section id="how" className="border-y bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-24">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {h("steps.title")}
              </h2>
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

        {/* ===== Security ===== */}
        <section className="mx-auto max-w-6xl px-4 py-24">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="mx-auto grid size-12 place-items-center rounded-xl bg-accent text-primary">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {h("security.title")}
            </h2>
            <p className="mt-3 text-muted-foreground">{h("security.subtitle")}</p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {security.map((s, i) => (
              <Reveal key={s.text} delay={i * 50}>
                <div className="flex h-full items-start gap-3 rounded-xl border bg-card p-5">
                  <s.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm">{s.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <Link href="/privacy" className="text-primary underline-offset-4 hover:underline">
              {h("security.privacy")}
            </Link>
            <Link href="/terms" className="text-primary underline-offset-4 hover:underline">
              {h("security.terms")}
            </Link>
            <Link href="/guide" className="text-primary underline-offset-4 hover:underline">
              {h("security.guide")}
            </Link>
          </div>
        </section>

        {/* ===== Pricing ===== */}
        <section id="pricing" className="border-y bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-24">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {pr("title")}
              </h2>
              <p className="mt-3 text-muted-foreground">{pr("subtitle")}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {h("pricing.billingNote")}
              </p>
            </Reveal>
            <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
              {plans.map((p, i) => (
                <Reveal key={p.name} delay={i * 90}>
                  <div
                    className={`relative flex h-full flex-col rounded-2xl border p-6 ${p.highlight ? "ring-gradient border-transparent bg-card shadow-xl shadow-primary/10" : "bg-card"}`}
                  >
                    {p.highlight && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-xs font-medium text-white shadow">
                        {pr("popular")}
                      </span>
                    )}
                    <div className="text-lg font-semibold">{p.name}</div>
                    <p className="text-sm text-muted-foreground">{p.audience}</p>
                    <div className="mt-4 flex items-end gap-1">
                      <span className="text-4xl font-bold">{p.price}</span>
                      <span className="mb-1 text-muted-foreground">{p.suffix}</span>
                    </div>
                    <ul className="mt-6 flex-1 space-y-3">
                      {p.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-sm">
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent text-primary">
                            <Check className="size-3" aria-hidden="true" />
                          </span>
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <Link href="/signup" className="mt-8">
                      <Button className="w-full" size="lg" variant={p.highlight ? "default" : "outline"}>
                        {p.cta}
                      </Button>
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-24">
          <Reveal className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {h("faq.title")}
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 50}>
                <details className="group rounded-xl border bg-card p-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
                    {f.q}
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Final CTA ===== */}
        <section className="mx-auto max-w-6xl px-4 pb-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-8 py-16 text-center text-white shadow-2xl shadow-primary/20">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
              <div className="relative">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {h("cta.title")}
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-white/80">
                  {h("cta.subtitle")}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link href="/signup">
                    <Button size="lg" className="gap-2 bg-white text-primary hover:bg-white/90">
                      {h("cta.primary")} <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10">
                      {h("cta.secondary")}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="border-t">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-2 md:grid-cols-5">
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-bold">
              <LogoMark className="size-8" />
              Centrank
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {h("footer.tagline")}
            </p>
          </div>
          <FooterCol
            title={h("footer.product")}
            links={[
              { label: h("footer.linkDashboard"), href: "/dashboard" },
              { label: h("footer.linkFeatures"), href: "#features" },
              { label: h("footer.linkPricing"), href: "#pricing" },
              { label: h("footer.linkConnect"), href: "/integrations" },
            ]}
          />
          <FooterCol
            title={h("footer.solutions")}
            links={[
              { label: h("footer.linkOwners"), href: "#audiences" },
              { label: h("footer.linkTeams"), href: "#audiences" },
              { label: h("footer.linkAgencies"), href: "#audiences" },
            ]}
          />
          <FooterCol
            title={h("footer.resources")}
            links={[
              { label: h("footer.linkFaq"), href: "#faq" },
              { label: h("footer.linkGuide"), href: "/guide" },
              { label: h("footer.linkStatus"), href: "/status" },
            ]}
          />
          <FooterCol
            title={h("footer.company")}
            links={[
              { label: h("footer.linkAbout"), href: "/about" },
              { label: h("footer.linkContact"), href: "/contact" },
              { label: h("footer.linkTerms"), href: "/terms" },
              { label: h("footer.linkPrivacy"), href: "/privacy" },
            ]}
          />
        </div>
        <div className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-muted-foreground">
            {h("footer.copyright")}
          </div>
        </div>
      </footer>
    </>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="text-sm font-semibold">{title}</div>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {links.map((l) =>
          l.href.startsWith("/") ? (
            <li key={l.label}>
              <Link href={l.href} className="transition-colors hover:text-foreground">
                {l.label}
              </Link>
            </li>
          ) : (
            <li key={l.label}>
              <a href={l.href} className="transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
