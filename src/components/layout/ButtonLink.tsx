import Link from "next/link";
import { cn } from "@/lib/utils";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "light";
  className?: string;
}) {
  const styles = {
    primary: "bg-gold text-forest-deep hover:bg-gold-light border border-gold",
    secondary: "bg-forest text-white hover:bg-forest-deep border border-forest",
    outline: "border border-white/70 text-white hover:bg-white hover:text-forest-deep",
    light: "bg-white text-forest-deep hover:bg-ivory border border-white",
  };
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-sm px-6 py-3 text-center text-[.78rem] font-bold uppercase tracking-[.07em] transition-colors duration-200",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
