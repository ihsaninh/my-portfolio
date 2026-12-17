import { Mode } from "@/src/features/hire-me/types/hire-me";
import { cn } from "@/src/shared/lib/utils";

interface ModeSelectorProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

const MODES: { value: Mode; label: string }[] = [
  { value: "HR", label: "I'm from HR" },
  { value: "TECH", label: "I'm an engineer" },
];

export function ModeSelector({
  mode,
  onModeChange,
}: Readonly<ModeSelectorProps>) {
  return (
    <div role="group" aria-label="Who is asking" className="flex">
      {MODES.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={mode === value}
          onClick={() => onModeChange(value)}
          className={cn(
            "min-h-12 flex-1 cursor-pointer border-2 border-[var(--ink)] px-2 text-base font-extrabold",
            mode === value
              ? "bg-[var(--ink)] text-white"
              : "hover:bg-[var(--ink)]/10",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
