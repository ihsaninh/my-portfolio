"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import Link from "next/link";
import { useState } from "react";

import {
  ChatInput,
  ChatMessage,
  ModeSelector,
  PresetButtons,
} from "@/src/features/hire-me/components";
import {
  useScrollToBottom,
  useTextareaAutoResize,
} from "@/src/features/hire-me/hooks/useHireMe";
import { Mode } from "@/src/features/hire-me/types/hire-me";
import { HR_PRESETS, TECH_PRESETS } from "@/src/shared/lib/constants";
import { cn } from "@/src/shared/lib/utils";

const transport = new DefaultChatTransport({ api: "/api/ask" });

export default function HireMePage() {
  const [mode, setMode] = useState<Mode>("HR");
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({ transport });

  const bottomRef = useScrollToBottom(messages, status);
  const textareaRef = useTextareaAutoResize(input);

  const waiting = status === "submitted" || status === "streaming";
  const started = messages.length > 0;
  const presets = mode === "HR" ? HR_PRESETS : TECH_PRESETS;

  const ask = (text: string) => {
    if (waiting || !text.trim()) return;
    sendMessage({ text: text.trim() }, { body: { mode } });
  };

  const handleSubmit = () => {
    if (waiting || !input.trim()) return;
    ask(input);
    setInput("");
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--paper)] text-base leading-normal text-[var(--ink)] lg:h-dvh lg:flex-row">
      <aside className="panel sim flex shrink-0 flex-col bg-[var(--ground)] px-5 pt-4 pb-6 [--cut:3rem]! sm:px-10 lg:w-[25rem] lg:overflow-y-auto lg:pt-5 lg:pb-8 lg:[--cut:4.5rem]!">
        <Link
          href="/"
          className="link inline-flex min-h-11 items-center self-start font-bold"
        >
          Ihsan Nurul Habib
        </Link>
        <h1
          className={cn(
            "font-extrabold tracking-[-0.04em] lg:mt-8 lg:text-[3.125rem] lg:leading-none",
            started ? "sr-only lg:not-sr-only" : "mt-4 text-5xl leading-none",
          )}
        >
          Interview me
        </h1>
        <p
          className={cn(
            "mt-4 max-w-[32em] text-[1.0625rem] font-medium lg:block",
            started && "hidden",
          )}
        >
          An AI answers for me, from my CV and projects, in Indonesian or
          English. It can get things wrong, so check the details with me.
        </p>
        <div className="mt-3 lg:mt-7">
          <ModeSelector mode={mode} onModeChange={setMode} />
        </div>
        <section
          aria-labelledby="presets"
          className={cn("mt-6 lg:mt-8 lg:block", started && "hidden")}
        >
          <h2 id="presets" className="mb-3 text-[1.0625rem] font-extrabold">
            Start with one of these
          </h2>
          <PresetButtons
            presets={presets}
            onPresetClick={ask}
            disabled={waiting}
          />
        </section>
        <a
          href="/document/CV-Ihsan-Nurul-Habib.pdf"
          download
          className={cn(
            "link mt-auto min-h-11 items-center self-start pt-4 font-bold lg:inline-flex",
            started ? "hidden" : "inline-flex",
          )}
        >
          Download my CV
        </a>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col lg:min-h-0">
        <div
          role="log"
          aria-label="Interview"
          className={cn(
            "flex-1 px-5 sm:px-10 lg:min-h-0 lg:overflow-y-auto lg:px-14 lg:pt-12",
            started && "pt-8",
          )}
        >
          <div className="mx-auto flex max-w-[52rem] flex-col gap-7">
            {!started && (
              <p className="hidden max-w-[20em] text-3xl leading-tight font-extrabold tracking-[-0.025em] lg:block">
                Pick a question on the left, or ask your own below.
              </p>
            )}
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {status === "submitted" && (
              <p className="text-lg font-medium">Writing an answer…</p>
            )}
            {status === "error" && (
              <p role="alert" className="max-w-[36rem] text-lg font-bold">
                The AI couldn&apos;t answer just now. Wait a minute, then ask
                again.
              </p>
            )}
            {/* The margin keeps the last line clear of the sticky input. */}
            <div ref={bottomRef} className="scroll-mb-28 lg:scroll-mb-0" />
          </div>
        </div>
        <div className="sticky bottom-0 bg-[var(--paper)] px-5 py-4 sm:px-10 lg:px-14 lg:pb-10">
          <div className="mx-auto max-w-[52rem]">
            <ChatInput
              input={input}
              onInputChange={setInput}
              onSubmit={handleSubmit}
              disabled={waiting}
              placeholder="Type your question"
              textareaRef={textareaRef}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
