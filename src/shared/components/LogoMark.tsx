/** The favicon's SIM card, whose chip is the letter I. */
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path
        className="fill-[var(--ground)]"
        d="M3 0h18l11 11v18a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z"
      />
      <path fill="#25103d" d="M6 8h20v6h-6v6h6v6H6v-6h6v-6H6z" />
    </svg>
  );
}
