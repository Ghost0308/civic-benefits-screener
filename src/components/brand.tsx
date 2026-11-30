type BrandMarkProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function BrandMark({ tone = "dark", className }: BrandMarkProps) {
  const toneClasses =
    tone === "dark"
      ? "border-forest-deep bg-forest text-paper shadow-[2px_2px_0_0_#0b392c]"
      : "border-paper/40 bg-paper text-forest shadow-[2px_2px_0_0_rgba(251,252,248,0.25)]";

  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-[4px] border ${toneClasses} ${className ?? ""}`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-[1.55rem]">
        <path
          d="M3.5 7.3a2 2 0 0 1 2-2h4.8l1.8 2.2h6.4a2 2 0 0 1 2 2v8.2a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7.3Z"
          fill="currentColor"
        />
        <path
          d="m8.2 13.2 2.4 2.4 5.2-5.2"
          stroke={tone === "dark" ? "#fbfcf8" : "#145c46"}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Wordmark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "dark" ? "text-ink" : "text-paper";
  const sub = tone === "dark" ? "text-ink-soft" : "text-paper/65";

  return (
    <span className="flex flex-col">
      <span
        className={`font-display text-[1.4rem] font-semibold leading-none tracking-[-0.015em] ${text}`}
      >
        Adhikar
      </span>
      <span className={`mt-1 text-[10.5px] font-medium leading-none ${sub}`}>
        Benefits check
      </span>
    </span>
  );
}
