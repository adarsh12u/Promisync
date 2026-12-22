export function StatusPill({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-bg-card px-3 py-1.5 font-mono text-[13px] font-bold leading-[18px] tracking-normal tabular-nums text-text-primary sm:tracking-[0.25px]">
      <span
        className="h-2 w-2 animate-status shrink-0 rounded-full bg-success"
        aria-hidden="true"
      />
      {children}
    </p>
  );
}
