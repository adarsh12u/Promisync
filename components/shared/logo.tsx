export function Logo({ size = 34 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="9" fill="#005C55" />
        <path
          d="M11 26V11.5C11 10.6716 11.6716 10 12.5 10H19.5C22.8137 10 25.5 12.6863 25.5 16C25.5 19.3137 22.8137 22 19.5 22H15"
          stroke="#FFFFFF"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 16H19.5"
          stroke="#A3FAEF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24.5" r="3" fill="#D97706" />
        <circle
          cx="24"
          cy="24.5"
          r="5"
          stroke="#D97706"
          strokeOpacity="0.35"
          strokeWidth="1.25"
        />
      </svg>
      <span className="font-heading text-xl font-semibold leading-7 tracking-tight text-text-primary">
        Promi<span className="text-brand-primary">sync</span>
      </span>
    </span>
  );
}
