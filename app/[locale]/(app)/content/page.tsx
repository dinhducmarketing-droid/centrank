"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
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
  const t = useTranslations("Content");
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
    if (!topic.trim()) return toast.error(t("needTopic"));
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
      toast.success(t("outlineDone"));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("error"));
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
      toast.success(t("articleDone"));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("error"));
    } finally {
      setLoading(null);
    }
  }

  return (
    <>
      <PageHeader title={t("title")} description={t("subtitle")} />

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        {/* Left column: input */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="size-4 text-primary" /> {t("infoTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>{t("topic")}</Label>
              <Input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={t("topicPh")}
              />
            </div>
            <div className="space-y-2">
              <Label>{t("keywords")}</Label>
              <Input
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder={t("keywordsPh")}
              />
            </div>
            <div className="space-y-2">
              <Label>{t("length")}</Label>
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
              {loading === "outline" ? t("step1Loading") : t("step1")}
            </Button>
          </CardContent>
        </Card>

        {/* Right column: results */}
        <div className="space-y-6">
          {outline && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <ListTree className="size-4 text-primary" /> {t("outlineHeading")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-muted-foreground">
                    {t("titleLabel")}
                  </div>
                  <div className="font-medium">{outline.title}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">
                    {t("metaLabel")}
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
                  {loading === "article" ? t("step2Loading") : t("step2")}
                </Button>
              </CardContent>
            </Card>
          )}

          {article && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="size-4 text-primary" /> {t("articleHeading")}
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
                      toast.success(t("copied"));
                    }}
                  >
                    {t("copyMd")}
                  </Button>
                  <Button variant="outline" disabled>
                    {t("wordpressSoon")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {!outline && !article && (
            <div className="flex h-64 items-center justify-center rounded-lg border border-dashed text-center text-sm text-muted-foreground">
              {t("emptyState")}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
