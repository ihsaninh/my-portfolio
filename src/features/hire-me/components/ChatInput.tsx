import React from "react";

interface ChatInputProps {
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  placeholder: string;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
}

export function ChatInput({
  input,
  onInputChange,
  onSubmit,
  disabled,
  placeholder,
  textareaRef,
}: Readonly<ChatInputProps>) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="flex items-end gap-2 bg-[color-mix(in_srgb,var(--ink)_9%,var(--paper))] p-2"
    >
      {/* Stays enabled while waiting, so focus is not lost between questions. */}
      <textarea
        ref={textareaRef}
        rows={1}
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label="Your question"
        className="min-h-13 min-w-0 flex-1 resize-none bg-transparent px-3 py-3 text-lg leading-7 font-medium placeholder:text-[var(--ink)]/75"
      />
      <button
        type="submit"
        disabled={disabled || !input.trim()}
        className="h-13 cursor-pointer bg-[var(--pick-bg)] px-6 text-lg font-extrabold text-[var(--pick-ink)] disabled:cursor-default sm:px-8"
      >
        Ask
      </button>
    </form>
  );
}
