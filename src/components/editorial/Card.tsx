import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SmartImage } from "../media/SmartImage";
import { cn } from "@/lib/utils";

export function ImageCard({
  href,
  image,
  kicker,
  title,
  copy,
  className,
}: {
  href: string;
  image: string;
  kicker: string;
  title: string;
  copy?: string;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("group block border border-black/10 bg-white institutional-shadow", className)}>
      <SmartImage image={image} alt={title} className="aspect-[16/10]" />
      <div className="p-6">
        <p className="small-caps text-forest">{kicker}</p>
        <h3 className="font-serif-display mt-3 text-2xl font-bold leading-tight text-forest-deep group-hover:text-forest">{title}</h3>
        {copy ? <p className="mt-3 text-sm leading-6 text-muted">{copy}</p> : null}
        <span className="small-caps mt-5 inline-flex items-center gap-2 text-forest">Explore <ArrowRight size={14} /></span>
      </div>
    </Link>
  );
}

export function TextCard({
  href,
  kicker,
  title,
  copy,
}: {
  href: string;
  kicker: string;
  title: string;
  copy: string;
}) {
  return (
    <Link href={href} className="group block reference-panel p-7 transition-colors hover:border-forest/35">
      <p className="small-caps text-forest">{kicker}</p>
      <h3 className="font-serif-display mt-3 text-2xl font-bold leading-tight text-forest-deep">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{copy}</p>
      <span className="small-caps mt-5 inline-flex items-center gap-2 text-forest">Learn more <ArrowRight size={14} /></span>
    </Link>
  );
}
