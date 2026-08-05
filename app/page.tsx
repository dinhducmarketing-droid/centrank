import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { ThemeToggle } from "@/components/theme-toggle";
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
} from "lucide-react";

const features = [
  {
    icon: Plug,
    title: "Kết nối Google một lần",
    desc: "Liên kết Search Console, Analytics và Google Ads chỉ một lần. Mọi số liệu được đồng bộ về cùng một nơi — không còn đăng nhập rải rác qua nhiều công cụ.",
    span: "md:col-span-2",
  },
  {
    icon: Search,
    title: "Theo dõi thứ hạng từ khóa",
    desc: "Vị trí trung bình lấy trực tiếp từ Search Console, lưu lịch sử và trực quan hóa theo thời gian.",
    span: "",
  },
  {
    icon: Sparkles,
    title: "Sản xuất nội dung với AI",
    desc: "Từ dàn ý đến bài hoàn chỉnh chuẩn SEO, đúng giọng website của bạn. Bạn luôn duyệt trước khi xuất bản.",
    span: "",
  },
  {
    icon: BarChart3,
    title: "Dashboard hợp nhất",
    desc: "Thứ hạng, traffic và chi phí quảng cáo hiển thị cạnh nhau — đánh giá hiệu quả organic và paid chỉ trong một màn hình.",
    span: "md:col-span-2",
  },
];

const steps = [
  {
    n: "01",
    title: "Kết nối tài khoản Google",
    desc: "Cấp quyền Search Console và Analytics một cách an toàn chỉ trong vài giây — dữ liệu bắt đầu đồng bộ ngay.",
  },
  {
    n: "02",
    title: "Theo dõi & phân tích",
    desc: "Thêm từ khóa và xem thứ hạng, traffic được cập nhật hằng ngày trên một dashboard hợp nhất.",
  },
  {
    n: "03",
    title: "Sản xuất & tối ưu nội dung",
    desc: "Dùng AI viết bài chuẩn SEO đúng giọng thương hiệu, duyệt lại và xuất bản.",
  },
];

const stats = [
  { icon: Globe, value: "4 kênh", label: "Google hợp nhất một cổng" },
  { icon: Search, value: "Top 100", label: "theo dõi thứ hạng từ khóa" },
  { icon: Zap, value: "~60 giây", label: "tạo một bài chuẩn SEO" },
  { icon: ShieldCheck, value: "Bảo mật", label: "mã hóa & phân quyền dữ liệu" },
];

const plans = [
  {
    name: "Free",
    price: "0đ",
    suffix: "",
    desc: "Trải nghiệm đầy đủ với một website.",
    features: ["1 website", "20 từ khóa", "5 bài AI/tháng", "Search Console"],
    cta: "Bắt đầu miễn phí",
    highlight: false,
  },
  {
    name: "Pro",
    price: "299k",
    suffix: "/tháng",
    desc: "Dành cho doanh nghiệp & marketer.",
    features: [
      "10 website",
      "500 từ khóa",
      "100 bài AI/tháng",
      "Analytics + Ads",
      "Báo cáo hợp nhất",
    ],
    cta: "Dùng thử Pro",
    highlight: true,
  },
  {
    name: "Agency",
    price: "899k",
    suffix: "/tháng",
    desc: "Dành cho agency quản lý nhiều khách hàng.",
    features: [
      "100 website",
      "5.000 từ khóa",
      "1.000 bài AI/tháng",
      "Thành viên & phân quyền",
      "Ưu tiên hỗ trợ",
    ],
    cta: "Liên hệ",
    highlight: false,
  },
];

const faqs = [
  {
    q: "Dữ liệu thứ hạng từ khóa lấy từ đâu?",
    a: "Trực tiếp từ Google Search Console (vị trí trung bình) — nguồn chính thức của Google, chính xác và miễn phí. Về sau có thể tích hợp thêm SERP API để đo thứ hạng theo thời điểm nếu bạn cần.",
  },
  {
    q: "Nội dung do AI viết có bảo đảm chất lượng không?",
    a: "AI xây dàn ý rồi viết theo giọng văn website của bạn. Quy trình luôn có bước bạn duyệt và chỉnh sửa trước khi xuất bản, kèm kiểm tra trùng lặp — bạn giữ toàn quyền kiểm soát.",
  },
  {
    q: "Dữ liệu Google của tôi có được bảo vệ không?",
    a: "Có. Token truy cập được mã hóa khi lưu trữ, dữ liệu mỗi khách hàng được cách ly hoàn toàn, và nền tảng chỉ đọc đúng phạm vi bạn cấp quyền.",
  },
  {
    q: "Tôi có cần cài đặt phần mềm không?",
    a: "Không. Đây là nền tảng web — chỉ cần trình duyệt trên máy tính hay điện thoại là sử dụng được, luôn cập nhật phiên bản mới nhất.",
  },
];

export default function Home() {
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
            <a href="#features" className="transition-colors hover:text-foreground">
              Tính năng
            </a>
            <a href="#how" className="transition-colors hover:text-foreground">
              Cách hoạt động
            </a>
            <a href="#pricing" className="transition-colors hover:text-foreground">
              Bảng giá
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link href="/login" className="hidden sm:block">
              <Button variant="ghost">Đăng nhập</Button>
            </Link>
            <Link href="/signup">
              <Button>Đăng ký</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="pointer-events-none absolute left-1/2 top-[-10%] -z-0 h-[420px] w-[720px] -translate-x-1/2 glow opacity-60" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-sm text-muted-foreground backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Nền tảng quản lý SEO &amp; Marketing hợp nhất
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Hợp nhất SEO &amp; Marketing
              <br />
              <span className="text-gradient">về một cổng duy nhất</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Kết nối Google Search Console, Analytics và Ads chỉ một lần. Theo
              dõi thứ hạng từ khóa và sản xuất nội dung chuẩn SEO — tất cả trong
              một giao diện, thay cho hàng chục công cụ rời rạc.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup">
                <Button size="lg" className="gap-2">
                  Bắt đầu miễn phí <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline">
                  Xem demo dashboard
                </Button>
              </Link>
            </div>

            <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" /> Miễn phí để bắt đầu
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" /> Không cần thẻ tín dụng
              </span>
              <span className="hidden items-center gap-1.5 sm:flex">
                <Check className="size-4 text-primary" /> Dữ liệu được mã hóa
              </span>
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:150ms]">
            <HeroPreview />
          </div>
        </div>
      </section>

      {/* ===== Stats band ===== */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground">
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
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">
            Tính năng
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Một nền tảng, trọn vẹn quy trình SEO
          </h2>
          <p className="mt-3 text-muted-foreground">
            Từ theo dõi thứ hạng đến sản xuất nội dung — mọi công cụ được đặt
            trong cùng một quy trình mạch lạc, dễ kiểm soát.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className={f.span}>
              <div className="group h-full rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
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
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">
              Cách hoạt động
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Bắt đầu chỉ trong ba bước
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

      {/* ===== Pricing ===== */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">
            Bảng giá
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Giá đơn giản, minh bạch
          </h2>
          <p className="mt-3 text-muted-foreground">
            Bắt đầu miễn phí, nâng cấp khi cần.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-6 ${
                  p.highlight
                    ? "border-primary/50 bg-card shadow-xl shadow-primary/10"
                    : "bg-card"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-3 py-1 text-xs font-medium text-white shadow">
                    Phổ biến nhất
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
                  <Button
                    className="w-full"
                    size="lg"
                    variant={p.highlight ? "default" : "outline"}
                  >
                    {p.cta}
                  </Button>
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
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Câu hỏi thường gặp
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 70}>
                <details className="group rounded-xl border bg-card p-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
                    {f.q}
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border text-muted-foreground transition-transform group-open:rotate-45">
                      +
                    </span>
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
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Sẵn sàng hợp nhất công việc SEO của bạn?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-white/80">
                Tạo tài khoản miễn phí và kết nối Google chỉ trong vài phút.
              </p>
              <Link href="/signup" className="mt-8 inline-block">
                <Button
                  size="lg"
                  className="gap-2 bg-white text-primary hover:bg-white/90"
                >
                  Bắt đầu miễn phí <ArrowRight className="size-4" />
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
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Cổng quản lý SEO &amp; Marketing hợp nhất cho website Việt.
            </p>
          </div>
          <FooterCol
            title="Sản phẩm"
            links={["Tính năng", "Bảng giá", "Dashboard", "Kết nối Google"]}
          />
          <FooterCol
            title="Tài nguyên"
            links={["Hướng dẫn", "Blog SEO", "Trạng thái", "Liên hệ"]}
          />
          <FooterCol
            title="Công ty"
            links={["Về chúng tôi", "Điều khoản", "Bảo mật"]}
          />
        </div>
        <div className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-muted-foreground">
            © 2026 Centrank. Xây bằng Next.js + Supabase.
          </div>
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
            <a href="#" className="transition-colors hover:text-foreground">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
