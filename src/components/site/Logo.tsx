import { Link } from "@tanstack/react-router";

export function HangerMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 12a4 4 0 1 1 6 3.5c-1.2.7-2 1.6-2 3V21" />
      <path d="M24 21 5 36h38L24 21Z" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="TrendWear home">
      <HangerMark className="h-9 w-9 text-primary" />
      <span className="leading-none">
        <span className="block text-xl font-bold tracking-tight">Trend<span className="text-primary">Wear</span></span>
        <span className="block text-[9px] tracking-[0.3em] text-muted-foreground">FASHION STORE</span>
      </span>
    </Link>
  );
}
