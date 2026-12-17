interface PresetButtonsProps {
  presets: readonly string[];
  onPresetClick: (preset: string) => void;
  disabled: boolean;
}

export function PresetButtons({
  presets,
  onPresetClick,
  disabled,
}: Readonly<PresetButtonsProps>) {
  return (
    <ul lang="id">
      {presets.map((preset) => (
        <li key={preset} className="border-t-2 border-[var(--ink)]/25">
          <button
            type="button"
            onClick={() => onPresetClick(preset)}
            disabled={disabled}
            className="min-h-14 w-full cursor-pointer py-2.5 text-left text-[1.0625rem] leading-snug font-bold underline-offset-4 hover:underline hover:decoration-2 disabled:cursor-default disabled:no-underline"
          >
            {preset}
          </button>
        </li>
      ))}
    </ul>
  );
}
