import Anthropic from "@anthropic-ai/sdk";
import { config } from "@/lib/config";

function getClient() {
  return new Anthropic({ apiKey: config.anthropic.apiKey });
}

export interface GenerateOutlineInput {
  topic: string;
  keywords: string[];
  language?: string; // mặc định tiếng Việt
  toneSamples?: string[]; // vài đoạn bài cũ để bắt chước giọng văn
}

export interface ArticleOutline {
  title: string;
  metaDescription: string;
  headings: { h2: string; h3?: string[] }[];
}

/** Bước 1 của pipeline: tạo tiêu đề + meta + dàn ý (để user duyệt trước). */
export async function generateOutline(
  input: GenerateOutlineInput,
): Promise<ArticleOutline> {
  const client = getClient();
  const lang = input.language ?? "tiếng Việt";
  const tone = input.toneSamples?.length
    ? `\n\nMẫu giọng văn cần bắt chước:\n${input.toneSamples.join("\n---\n")}`
    : "";

  const msg = await client.messages.create({
    model: config.anthropic.model,
    max_tokens: 1500,
    system:
      "Bạn là chuyên gia SEO content. Trả về JSON hợp lệ theo schema yêu cầu, không kèm giải thích.",
    messages: [
      {
        role: "user",
        content: `Viết dàn ý bài SEO bằng ${lang}.
Chủ đề: ${input.topic}
Từ khóa cần tối ưu: ${input.keywords.join(", ")}${tone}

Trả về JSON đúng schema:
{"title": string, "metaDescription": string, "headings": [{"h2": string, "h3": string[]}]}`,
      },
    ],
  });

  const text = msg.content.find((b) => b.type === "text");
  const raw = text && "text" in text ? text.text : "{}";
  return JSON.parse(extractJson(raw)) as ArticleOutline;
}

export interface GenerateArticleInput {
  outline: ArticleOutline;
  keywords: string[];
  language?: string;
  toneSamples?: string[];
  wordCount?: number;
}

/** Bước 2 của pipeline: viết bài đầy đủ (markdown) theo dàn ý đã duyệt. */
export async function generateArticle(
  input: GenerateArticleInput,
): Promise<string> {
  const client = getClient();
  const lang = input.language ?? "tiếng Việt";
  const tone = input.toneSamples?.length
    ? `\n\nBắt chước giọng văn của các mẫu sau:\n${input.toneSamples.join("\n---\n")}`
    : "";

  const msg = await client.messages.create({
    model: config.anthropic.model,
    max_tokens: 4000,
    system:
      "Bạn là cây viết SEO chuyên nghiệp. Viết tự nhiên, giá trị thật cho người đọc, tránh nhồi nhét từ khóa. Trả về nội dung Markdown.",
    messages: [
      {
        role: "user",
        content: `Viết bài hoàn chỉnh bằng ${lang}, khoảng ${input.wordCount ?? 1200} từ.
Tiêu đề: ${input.outline.title}
Từ khóa cần tối ưu (dùng tự nhiên): ${input.keywords.join(", ")}
Dàn ý (dùng làm H2/H3):
${JSON.stringify(input.outline.headings, null, 2)}${tone}

Yêu cầu: dùng heading Markdown (##, ###), có mở bài và kết luận, chèn từ khóa tự nhiên.`,
      },
    ],
  });

  const text = msg.content.find((b) => b.type === "text");
  return text && "text" in text ? text.text : "";
}

/** Tách khối JSON đầu tiên khỏi chuỗi (phòng khi model bọc trong ```json). */
function extractJson(s: string): string {
  const fenced = s.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) return fenced[1].trim();
  const start = s.indexOf("{");
  const end = s.lastIndexOf("}");
  return start >= 0 && end > start ? s.slice(start, end + 1) : "{}";
}
