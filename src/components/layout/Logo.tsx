import Link from "next/link";
import { cn } from "@/lib/utils";

export function SacredMelonMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={cn("h-10 w-10", className)}>
      <path d="M48 7 87 82H9L48 7Z" fill="none" stroke="#F1C65C" strokeWidth="7" strokeLinejoin="round" />
      <path d="M48 24c14 13 20 27 20 43 0 8-4 15-20 15s-20-7-20-15c0-16 6-30 20-43Z" fill="#F1C65C" />
      <path d="M48 33c8 10 12 20 12 32 0 5-3 9-12 9s-12-4-12-9c0-12 4-22 12-32Z" fill="#012552" />
      <path d="M48 40v28M41 54c4 3 10 3 14 0" stroke="#F7D77E" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ inverse = false, compact = false }: { inverse?: boolean; compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Church of the Sacred Melon home">
      <SacredMelonMark className={cn(compact ? "h-8 w-8" : "h-11 w-11")} />
      <span className={cn(
        "logo-wordmark block whitespace-nowrap font-bold uppercase leading-none",
        compact ? "text-xl tracking-[.04em]" : "text-3xl tracking-[.03em] lg:text-4xl",
        inverse ? "text-white" : "text-forest",
      )}>
        Sacred Melon
      </span>
    </Link>
  );
}
