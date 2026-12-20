import { Publication } from "@/types/content";
import { SacredMelonMark } from "../layout/Logo";
import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  green: "from-forest to-forest-deep text-ivory",
  deep: "from-[#011426] to-forest-deep text-ivory",
  gold: "from-[#b98b24] to-[#f1c65c] text-forest-deep",
  ivory: "from-ivory to-white text-forest-deep",
  orange: "from-[#8f4d25] to-[#d7904f] text-ivory",
  red: "from-[#5a1d24] to-[#a6404a] text-ivory",
  blue: "from-[#173e49] to-[#4b8990] text-ivory",
};

export function PublicationCover({ publication, large = false }: { publication: Publication; large?: boolean }) {
  return (
    <div className={cn("relative flex aspect-[3/4] flex-col justify-between overflow-hidden bg-gradient-to-br p-6 shadow-2xl", tones[publication.coverTone] || tones.green, large && "p-8")}>
      <div className="absolute inset-4 border border-current opacity-35" />
      <div className="relative">
        <p className="small-caps text-[.55rem] opacity-75">The Complete Cultivation Library</p>
        <h3 className={cn("font-serif-display mt-8 text-center font-bold leading-tight", large ? "text-4xl" : "text-2xl")}>{publication.title}</h3>
      </div>
      <div className="relative mx-auto opacity-90"><SacredMelonMark className={cn("mx-auto", large ? "h-24 w-24" : "h-16 w-16")} /></div>
      <div className="relative text-center">
        <p className="small-caps text-[.55rem] opacity-75">M. Rind Humbert</p>
        <p className="mt-2 font-serif-display text-sm italic opacity-80">{publication.year}</p>
      </div>
    </div>
  );
}
