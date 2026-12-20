import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/layout/ButtonLink";
import { SmartImage } from "@/components/media/SmartImage";
import { locations } from "@/content/locations";

const images = ["grand-staircase", "melon-pedestal", "vine-map", "hero-conservatory", "ceremony-harvest", "hydration-meditation"];

export function generateStaticParams() {
  return locations.map((location) => ({ center: location.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ center: string }> }): Promise<Metadata> {
  const { center } = await params;
  const location = locations.find((item) => item.slug === center);
  return { title: location?.name, description: location?.description };
}

export default async function LocationPage({ params }: { params: Promise<{ center: string }> }) {
  const { center } = await params;
  const index = locations.findIndex((item) => item.slug === center);
  const location = locations[index];
  if (!location) notFound();
  const image = images[index % images.length];
  return (
    <main>
      <Hero compact kicker={`${location.region} • Opened ${location.opened}`} title={location.name} copy={location.description} image={image} />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_360px] lg:py-24">
        <article>
          <p className="small-caps text-gold">Architecture</p>
          <h2 className="font-serif-display mt-3 text-3xl font-bold text-forest-deep">A Space Arranged for Reverent Distribution</h2>
          <p className="editorial-copy mt-6 text-lg text-charcoal/90">{location.architecture}</p>
          <p className="editorial-copy mt-6 text-lg text-charcoal/90">Visitors are welcomed into a sequence of quiet galleries, instructional rooms and ceremonial halls where the movement from dormancy to distribution is spatially rehearsed. Its scale reflects the Church’s conviction that communal renewal deserves architectural permanence.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <SmartImage image={image} alt={`${location.name} interior`} className="aspect-[16/11]" />
            <SmartImage image={images[(index + 2) % images.length]} alt={`${location.name} ceremonial detail`} className="aspect-[16/11]" />
          </div>
        </article>
        <aside className="h-fit border border-gold/30 bg-white p-7 lg:sticky lg:top-32">
          <p className="small-caps text-gold">Visitor information</p>
          <h2 className="font-serif-display mt-3 text-2xl font-bold text-forest-deep">{location.city}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{location.country}</p>
          <div className="mt-6 space-y-3 border-t border-gold/25 pt-5 text-sm">
            <p><strong>Capacity:</strong> {location.capacity} ceremonial seats</p>
            <p><strong>Status:</strong> Open to visitors</p>
            <p><strong>Admission:</strong> Voluntary and free</p>
          </div>
          <p className="small-caps mt-7 text-gold">Weekly schedule</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
            {location.schedule.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <ButtonLink href="/membership/events" className="mt-7 w-full px-3">Register Interest</ButtonLink>
        </aside>
      </Container>
    </main>
  );
}
