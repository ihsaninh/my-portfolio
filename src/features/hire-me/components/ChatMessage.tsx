import { ChatMessage as ChatMessageType } from "@/src/features/hire-me/types/hire-me";
import { MarkdownRenderer } from "@/src/shared/lib/mdx/markdown-renderer";

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: Readonly<ChatMessageProps>) {
  const text = message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("")
    .trim();

  if (message.role === "user") {
    return (
      <div className="sim max-w-[30rem] self-end bg-[var(--pick-bg)] py-4 pr-12 pl-6 text-lg leading-snug font-bold wrap-anywhere whitespace-pre-wrap text-[var(--pick-ink)] [--cut:1.5rem]!">
        <span className="sr-only">You asked: </span>
        {text}
      </div>
    );
  }

  return (
    <div className="max-w-[36rem] wrap-anywhere">
      <p className="mb-1 text-[0.9375rem] font-extrabold">
        Ihsan, answered by AI
      </p>
      <div className="text-lg leading-relaxed">
        {MarkdownRenderer.renderBlocks(text)}
      </div>
    </div>
  );
}
