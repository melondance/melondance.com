import Link from "next/link";
import { SacredMelonMark } from "../layout/Logo";
import { cn } from "@/lib/utils";

export function BroadcastCard({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-sm border border-white/35 bg-white text-forest-deep shadow-2xl", className)}>
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#336699,#012552_72%)]">
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_20%_30%,white_1px,transparent_1px),radial-gradient(circle_at_80%_70%,white_1px,transparent_1px)] [background-size:70px_70px,90px_90px]" />
        <SacredMelonMark className="h-32 w-32 drop-shadow-2xl" />
        <div className="absolute inset-x-0 top-0 bg-forest/95 py-2 text-center text-sm font-bold uppercase tracking-[.09em] text-white">
          Melon Broadcasting Network
        </div>
        <div className="absolute left-4 top-12 rounded-sm bg-white px-2 py-1 text-xs font-bold text-red-700">● LIVE</div>
      </div>
      <div className="bg-[#d1d9e3] px-6 py-6 text-center">
        <p className="text-3xl font-extrabold tracking-[-.03em] text-forest">Curious?</p>
        <p className="mt-2 text-lg font-bold text-forest">Our doors are wide open.</p>
        <Link href="/locations" className="mt-5 block rounded-sm bg-forest px-5 py-3 font-bold text-white hover:bg-forest-deep">
          Locate a Conservatory
        </Link>
      </div>
    </div>
  );
}
