import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Container } from "../layout/Container";
import { SmartImage } from "../media/SmartImage";
import { cn } from "@/lib/utils";

export function Hero({
  kicker,
  title,
  copy,
  image,
  compact = false,
}: {
  kicker: string;
  title: string;
  copy: string;
  image: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  compact?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#012552,#336699_52%,#012552)] py-8 text-white lg:py-10">
      <button type="button" aria-label="Previous feature" className="absolute left-4 top-[42%] hidden p-3 text-white/90 transition-transform hover:-translate-x-1 lg:block xl:left-8">
        <ChevronLeft size={54} strokeWidth={1.1} />
      </button>
      <button type="button" aria-label="Next feature" className="absolute right-4 top-[42%] hidden p-3 text-white/90 transition-transform hover:translate-x-1 lg:block xl:right-8">
        <ChevronRight size={54} strokeWidth={1.1} />
      </button>
      <Container className="relative">
        <div className="relative mx-auto aspect-video max-w-4xl overflow-hidden bg-forest-deep shadow-[0_22px_70px_rgba(0,0,0,.34)]">
          <SmartImage image={image} alt={title} className="absolute inset-0 h-full w-full" priority />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(1,37,82,.66),rgba(1,37,82,.08)_58%,rgba(1,37,82,.18))]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <p className="small-caps text-[.68rem] text-gold-light drop-shadow">{kicker}</p>
            <h1 className={cn("mt-4 max-w-3xl logo-wordmark font-bold leading-tight text-white drop-shadow-lg", compact ? "text-3xl sm:text-4xl lg:text-5xl" : "text-4xl sm:text-5xl lg:text-6xl")}>{title}</h1>
            <p className="sr-only">{copy}</p>
          </div>
          <div className="absolute bottom-5 right-5 flex items-center gap-3 text-right">
            <span className="hidden text-sm leading-5 sm:block"><span className="block text-white/72">Play Video</span><strong className="block text-white">{title}</strong></span>
            <span className="grid h-12 w-12 place-items-center bg-white/95 text-forest-deep shadow-lg"><Play size={24} fill="currentColor" /></span>
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-2.5">
          {[0, 1, 2, 3, 4, 5].map((dot) => (
            <span key={dot} className={cn("h-2.5 w-2.5 rounded-full bg-white/35", dot === 0 && "bg-white")} />
          ))}
        </div>
      </Container>
    </section>
  );
}
