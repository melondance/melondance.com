import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  copy,
  inverse = false,
  align = "center",
}: {
  kicker?: string;
  title: string;
  copy?: string;
  inverse?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}> 
      {kicker ? <p className={cn("small-caps", inverse ? "text-gold-light" : "text-forest")}>{kicker}</p> : null}
      <h2 className={cn("font-serif-display mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl", inverse ? "text-ivory" : "text-forest-deep")}>{title}</h2>
      {copy ? <p className={cn("mt-5 text-lg leading-8", inverse ? "text-ivory/80" : "text-muted")}>{copy}</p> : null}
    </div>
  );
}
