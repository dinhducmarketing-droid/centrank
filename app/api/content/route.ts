import { NextResponse } from "next/server";
import { isAnthropicConfigured } from "@/lib/config";
import {
  generateOutline,
  generateArticle,
  type ArticleOutline,
} from "@/lib/anthropic/content";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * POST /api/content
 * body: { step: "outline", topic, keywords[], language?, toneSamples? }
 *   -> trả về dàn ý
 * body: { step: "article", outline, keywords[], language?, wordCount? }
 *   -> trả về bài viết markdown
 */
export async function POST(req: Request) {
  if (!isAnthropicConfigured()) {
    return NextResponse.json(
      { error: "Chưa cấu hình ANTHROPIC_API_KEY trong .env.local" },
      { status: 400 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body không hợp lệ" }, { status: 400 });
  }

  const step = body.step as string;

  try {
    if (step === "outline") {
      const outline = await generateOutline({
        topic: String(body.topic ?? ""),
        keywords: (body.keywords as string[]) ?? [],
        language: body.language as string | undefined,
        toneSamples: body.toneSamples as string[] | undefined,
      });
      return NextResponse.json({ outline });
    }

    if (step === "article") {
      const article = await generateArticle({
        outline: body.outline as ArticleOutline,
        keywords: (body.keywords as string[]) ?? [],
        language: body.language as string | undefined,
        wordCount: body.wordCount as number | undefined,
      });
      return NextResponse.json({ article });
    }

    return NextResponse.json({ error: "step không hợp lệ" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Lỗi khi gọi AI" },
      { status: 500 },
    );
  }
}
