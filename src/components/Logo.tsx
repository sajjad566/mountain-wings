export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="mw-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.9 0.12 85)" />
          <stop offset="1" stopColor="oklch(0.68 0.15 60)" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="31" className="fill-sky-mid" />
      <path
        d="M4 50 L22 30 L30 38 L40 24 L60 50 A31 31 0 0 1 4 50Z"
        className="fill-sky-deep"
      />
      <path
        d="M40 24 L45 31 L41 30 L38 33 Z"
        className="fill-primary-foreground/80"
      />
      {/* eagle */}
      <path
        fill="url(#mw-gold)"
        d="M32 26 C27 18 18 14 8 15 C14 17 17 20 19 23 C15 22 12 23 10 25 C16 25 22 26 27 29 L32 34 L37 29 C42 26 48 25 54 25 C52 23 49 22 45 23 C47 20 50 17 56 15 C46 14 37 18 32 26Z"
      />
      <circle cx="32" cy="24.5" r="2.3" fill="url(#mw-gold)" />
    </svg>
  );
}

export function Logo({
  light = false,
  tagline = false,
}: {
  light?: boolean;
  tagline?: boolean;
}) {
  return (
    <a
      href="/"
      className="group flex items-center gap-2.5"
      aria-label="MountainWings home"
    >
      <LogoMark className="h-10 w-10 shrink-0 transition-transform duration-700 group-hover:-translate-y-0.5" />
      <span className="leading-none">
        <span
          className={`block font-display text-xl font-bold tracking-tight ${light ? "text-primary-foreground" : "text-foreground"}`}
        >
          Mountain<span className="italic text-dawn">Wings</span>
        </span>
        {tagline && (
          <span
            className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] ${light ? "text-primary-foreground/60" : "text-muted-foreground"}`}
          >
            Wings over the mountains of life
          </span>
        )}
      </span>
    </a>
  );
}
