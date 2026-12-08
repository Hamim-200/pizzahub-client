import Link from "next/link";
import { Pizza } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 ${className}`}>
      <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
        <Pizza className="size-5" />
      </span>
      <span className="font-display text-2xl font-bold tracking-tight">
        Pizza<span className="text-primary">Hub</span>
      </span>
    </Link>
  );
}