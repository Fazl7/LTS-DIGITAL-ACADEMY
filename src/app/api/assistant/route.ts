/**
 * POST /api/assistant: streams newline-delimited JSON events.
 * Server-side key only, same-origin, per-IP rate limit, body and input caps.
 * Nothing the learner types is stored or logged (G12: retention rules).
 */
import { NextResponse, type NextRequest } from "next/server";
import { answer, searchAnswer, type AssistantEvent } from "@/lib/assistant/engine";
import { CANNED } from "@/lib/assistant/guards";
import { rateLimited } from "@/lib/leads";
import type { Lang } from "@/i18n/config";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_BODY = 16_000;

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") === "same-origin";
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "origin" }, { status: 403 });
  const len = Number(req.headers.get("content-length") ?? "0");
  if (len > MAX_BODY) return NextResponse.json({ error: "too-large" }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) return NextResponse.json({ error: "too-large" }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "bad-json" }, { status: 400 });
  }
  const lang: Lang = body.lang === "ml" ? "ml" : "en";
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "local";

  const limited = rateLimited(`assistant:${ip}`, 20, 600_000);
  const gen: AsyncGenerator<AssistantEvent> = limited
    ? searchAnswer(lang, typeof body.message === "string" ? body.message.slice(0, 600) : "", CANNED[lang].limited)
    : answer(lang, body.message, body.history, req.signal);

  const enc = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const { value, done } = await gen.next();
        if (done) return controller.close();
        controller.enqueue(enc.encode(JSON.stringify(value) + "\n"));
      } catch {
        controller.enqueue(enc.encode(JSON.stringify({ t: "replace", v: CANNED[lang].error }) + "\n"));
        controller.close();
      }
    },
    cancel() {
      void gen.return(undefined);
    },
  });
  return new Response(stream, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
}
