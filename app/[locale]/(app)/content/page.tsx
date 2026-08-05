"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ListTree, FileText } from "lucide-react";

interface Outline {
  title: string;
  metaDescription: string;
  headings: { h2: string; h3?: string[] }[];
}

export default function ContentPage() {
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [wordCount, setWordCount] = useState(1200);
  const [outline, setOutline] = useState<Outline | null>(null);
  const [article, setArticle] = useState("");
  const [loading, setLoading] = useState<"outline" | "article" | null>(null);

  const kwList = () =>
    keywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);

  async function makeOutline() {
    if (!topic.trim()) return toast.error("Nhập chủ đề trước");
    setLoading("outline");
    setArticle("");
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step: "outline", topic, keywords: kwList() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutline(data.outline);
      toast.success("Đã tạo dàn ý — xem lại rồi bấm Viết bài");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Lỗi");
    } finally {
      setLoading(null);
    }
  }

  async function makeArticle() {
    if (!outline) return;
    setLoading("article");
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step: "article",
          outline,
          keywords: kwList(),
          wordCount,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setArticle(data.article);
      toast.success("Đã viết xong bài — bạn có thể chỉnh sửa bên dưới");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Lỗi");
    } finally {
      setLoading(null);
    }
  }

  return (
    <>
      <PageHeader
        title="Viết bài AI"
        description="Pipeline: nhập chủ đề → tạo dàn ý (duyệt) → viết bài → chỉnh sửa → xuất."
      />

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        {/* Cột trái: input */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="size-4 text-primary" /> Thông tin bài viết
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Chủ đề</Label>
              <Input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="vd: Hướng dẫn SEO cho người mới"
              />
            </div>
            <div className="space-y-2">
              <Label>Từ khóa (phân cách bằng dấu phẩy)</Label>
              <Input
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="seo cơ bản, tối ưu onpage"
              />
            </div>
            <div className="space-y-2">
              <Label>Độ dài (số từ)</Label>
              <Input
                type="number"
                value={wordCount}
                onChange={(e) => setWordCount(Number(e.target.value))}
                min={400}
                step={100}
              />
            </div>
            <Button
              className="w-full"
              onClick={makeOutline}
              disabled={loading !== null}
            >
              {loading === "outline" ? "Đang tạo dàn ý..." : "1. Tạo dàn ý"}
            </Button>
          </CardContent>
        </Card>

        {/* Cột phải: kết quả */}
        <div className="space-y-6">
          {outline && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <ListTree className="size-4 text-primary" /> Dàn ý
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-muted-foreground">Tiêu đề</div>
                  <div className="font-medium">{outline.title}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">
                    Meta description
                  </div>
                  <div className="text-sm">{outline.metaDescription}</div>
                </div>
                <ul className="space-y-1 text-sm">
                  {outline.headings?.map((h, i) => (
                    <li key={i}>
                      <Badge variant="outline" className="mr-2">
                        H2
                      </Badge>
                      {h.h2}
                      {h.h3?.length ? (
                        <ul className="ml-8 list-disc text-muted-foreground">
                          {h.h3.map((s, j) => (
                            <li key={j}>{s}</li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
                <Button onClick={makeArticle} disabled={loading !== null}>
                  {loading === "article" ? "Đang viết bài..." : "2. Viết bài"}
                </Button>
              </CardContent>
            </Card>
          )}

          {article && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="size-4 text-primary" /> Bài viết
                  (Markdown)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  className="h-[480px] w-full resize-y rounded-md border bg-background p-3 font-mono text-sm"
                  value={article}
                  onChange={(e) => setArticle(e.target.value)}
                />
                <div className="mt-3 flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      navigator.clipboard.writeText(article);
                      toast.success("Đã copy Markdown");
                    }}
                  >
                    Copy Markdown
                  </Button>
                  <Button variant="outline" disabled>
                    Đăng lên WordPress (sắp có)
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {!outline && !article && (
            <div className="flex h-64 items-center justify-center rounded-lg border border-dashed text-center text-sm text-muted-foreground">
              Nhập chủ đề bên trái và bấm “Tạo dàn ý” để bắt đầu.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
