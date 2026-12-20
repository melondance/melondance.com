import Link from "next/link";
import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { locations } from "@/content/locations";

export const metadata = { title: "Interactive World Map" };

export default function LocationMapPage() {
  return (
    <main>
      <Hero compact kicker="Global Directory" title="The Interactive Vine" copy="A stylized world map of Houses of Cultivation across the major vine regions." image="vine-map" />
      <Container className="py-16 lg:py-24">
        <div className="border border-gold/30 bg-forest-deep p-5 shadow-2xl lg:p-8">
          <svg viewBox="0 0 100 62" className="h-auto w-full bg-[#132e27]" role="img" aria-label="World map of cultivation centers">
            <path d="M5 17 C9 8 22 7 29 14 C34 20 29 28 22 30 C15 33 6 28 5 17Z" fill="#1d493e" opacity=".78" />
            <path d="M25 35 C33 38 35 49 31 58 C24 56 20 45 25 35Z" fill="#1d493e" opacity=".78" />
            <path d="M42 13 C50 7 60 11 62 20 C56 25 47 25 42 20Z" fill="#1d493e" opacity=".78" />
            <path d="M45 25 C56 23 61 34 58 47 C51 55 43 48 42 37 C41 31 42 28 45 25Z" fill="#1d493e" opacity=".78" />
            <path d="M61 17 C72 9 88 15 91 27 C87 39 72 40 63 32 C58 27 57 22 61 17Z" fill="#1d493e" opacity=".78" />
            <path d="M79 43 C88 41 94 48 91 56 C83 60 76 52 79 43Z" fill="#1d493e" opacity=".78" />
            <path d="M18 27 C30 21 44 23 55 29 C66 35 77 33 87 28" fill="none" stroke="#F1C65C" strokeWidth=".45" opacity=".8" />
            {locations.map((location) => (
              <a key={location.slug} href={`/locations/${location.slug}`} aria-label={location.name}>
                <circle cx={location.coordinates.x} cy={location.coordinates.y} r="1.2" fill="#F1C65C" className="transition-opacity hover:opacity-70" />
                <circle cx={location.coordinates.x} cy={location.coordinates.y} r="2.6" fill="none" stroke="#F1C65C" strokeWidth=".25" opacity=".65" />
                <title>{location.name}</title>
              </a>
            ))}
          </svg>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {locations.map((location) => (
            <Link key={location.slug} href={`/locations/${location.slug}`} className="flex items-center justify-between border border-gold/25 bg-white p-4 hover:bg-ivory">
              <span><strong className="font-serif-display text-forest-deep">{location.city}</strong><span className="block text-sm text-muted">{location.region}</span></span>
              <span className="small-caps text-gold">Enter →</span>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
