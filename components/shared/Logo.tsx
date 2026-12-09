import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <path d="M16 3 3 9l13 21L29 9 16 3z" fill="#ffc400" />
        <path d="M16 3 3 9c8-3 18-3 26 0L16 3z" fill="#ff2d4f" />
        <circle cx="13" cy="13" r="2" fill="#ff2d4f" />
        <circle cx="19" cy="16" r="2" fill="#ff2d4f" />
        <circle cx="16" cy="21" r="1.6" fill="#ff2d4f" />
      </svg>
      <span className="font-display text-2xl font-extrabold tracking-tight text-primary">
        PizzaHub
      </span>
    </Link>
  );
}