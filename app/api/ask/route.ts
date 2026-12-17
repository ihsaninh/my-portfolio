import { google } from "@ai-sdk/google";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateText,
  type UIMessage,
} from "ai";
import { NextRequest } from "next/server";

import { buildSystemPrompt } from "@/src/features/hire-me/lib/prompt";
import type { Mode } from "@/src/features/hire-me/types/hire-me";
import {
  checkRateLimit,
  generalLimiter,
} from "@/src/shared/lib/services/rate-limit";

export const maxDuration = 30;

/** Older turns are dropped, so a long chat does not keep growing the prompt. */
const MAX_MESSAGES = 20;

const LANGUAGE_REMINDER =
  "(Answer my last question, in the same language as that question.)";

function hasText(message: UIMessage): boolean {
  return message.parts.some(
    (part) => part.type === "text" && part.text.trim() !== "",
  );
}

export async function POST(req: NextRequest) {
  const rateLimit = checkRateLimit(req, generalLimiter);
  if (rateLimit.limited) return rateLimit.response!;

  let body: { messages?: UIMessage[]; mode?: unknown } | null;
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON body", { status: 400 });
  }
  if (!Array.isArray(body?.messages)) {
    return new Response("Missing or invalid 'messages' array", { status: 400 });
  }

  const mode: Mode = body.mode === "TECH" ? "TECH" : "HR";

  // The client may only send chat turns: the system prompt is ours.
  const messages = body.messages
    .filter(
      (message) =>
        (message?.role === "user" || message?.role === "assistant") &&
        Array.isArray(message.parts) &&
        hasText(message),
    )
    .slice(-MAX_MESSAGES);
  if (messages.at(-1)?.role !== "user") {
    return new Response("Missing user message", { status: 400 });
  }

  try {
    // Not streamText: Gemini sometimes drops a stream halfway, which leaves a
    // cut-off answer. The answers are short, so waiting costs little.
    const { text } = await generateText({
      model: google("gemini-3.5-flash-lite"),
      system: buildSystemPrompt(mode),
      messages: [
        ...convertToModelMessages(messages),
        // Without this, an English question after Indonesian ones gets an
        // Indonesian answer.
        { role: "user", content: LANGUAGE_REMINDER },
      ],
      temperature: mode === "HR" ? 0.3 : 0.2,
    });
    if (!text.trim()) throw new Error("Gemini returned an empty answer");

    const stream = createUIMessageStream({
      execute: ({ writer }) => {
        writer.write({ type: "text-start", id: "answer" });
        writer.write({ type: "text-delta", id: "answer", delta: text });
        writer.write({ type: "text-end", id: "answer" });
      },
    });
    return createUIMessageStreamResponse({ stream });
  } catch (error) {
    console.error("Ask API error:", error);
    return new Response("The AI could not answer", { status: 502 });
  }
}
