import Link from "next/link";
import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { locations } from "@/content/locations";

export const metadata = { title: "Houses of Cultivation" };

export default function LocationsPage() {
  return (
    <main>
      <Hero compact kicker="The Global Vine" title="Houses of Cultivation Around the World" copy="An international directory of monumental sanctuaries, regional centers and community melon gardens." image="grand-staircase" primaryCta={{ href: "/locations/map", label: "Open World Map" }} />
      <Container className="py-16 lg:py-24">
        <SectionHeading kicker="Global Directory" title="Find Your Place Along the Vine" copy="Centers are listed by vine region, architectural character and weekly program." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {locations.map((location) => (
            <Link key={location.slug} href={`/locations/${location.slug}`} className="group border border-gold/25 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl">
              <p className="small-caps text-gold">{location.region}</p>
              <h2 className="font-serif-display mt-3 text-2xl font-bold leading-tight text-forest-deep group-hover:text-forest">{location.name}</h2>
              <p className="mt-3 text-sm font-semibold text-charcoal">{location.city} • {location.country}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{location.description}</p>
              <div className="mt-5 flex justify-between border-t border-gold/25 pt-4 text-xs text-muted">
                <span>Opened {location.opened}</span><span>Capacity {location.capacity}</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
