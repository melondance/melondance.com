import { ButtonLink } from "../layout/ButtonLink";
import { SmartImage } from "../media/SmartImage";
import { cn } from "@/lib/utils";

export function SplitFeature({
  image,
  kicker,
  title,
  copy,
  href,
  cta,
  reverse = false,
}: {
  image: string;
  kicker: string;
  title: string;
  copy: string;
  href: string;
  cta: string;
  reverse?: boolean;
}) {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        <SmartImage image={image} alt={title} className={cn("aspect-[16/11] institutional-shadow", reverse && "lg:order-2")} />
        <div className={cn(reverse && "lg:order-1")}>
          <p className="small-caps text-gold">{kicker}</p>
          <h2 className="font-serif-display mt-4 text-4xl font-bold leading-tight text-forest-deep">{title}</h2>
          <p className="mt-5 text-lg leading-8 text-muted">{copy}</p>
          <ButtonLink href={href} variant="secondary" className="mt-8">{cta}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
