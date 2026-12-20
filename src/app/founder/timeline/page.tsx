import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { founderTimeline } from "@/content/founder";

export const metadata = { title: "Interactive Founder Timeline" };

export default function FounderTimelinePage() {
  return (
    <main>
      <Hero compact kicker="The First Cultivator" title="A Chronology of Ripening" copy="An interactive-style institutional timeline tracing M. Rind Humbert from orchard birth to posthumous administrative amplification." image="archive-interview" />
      <Container className="py-16 lg:py-24">
        <SectionHeading kicker="Significant Events" title="The Official Chronology" copy="Dates and accomplishments preserved by the Humbert Archive." />
        <div className="relative mx-auto mt-14 max-w-4xl">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gold/45 md:left-1/2" />
          {founderTimeline.map((event, index) => (
            <div key={event.year} className={`relative mb-10 pl-14 md:w-1/2 ${index % 2 ? "md:ml-auto md:pl-14" : "md:pr-14 md:pl-0 md:text-right"}`}>
              <span className={`absolute top-1 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-forest font-serif-display text-xs font-bold text-gold-light ${index % 2 ? "left-0 md:-left-5" : "left-0 md:left-auto md:-right-5"}`}>{index + 1}</span>
              <div className="border border-gold/25 bg-white p-6 shadow-sm">
                <p className="small-caps text-gold">{event.year}</p>
                <h2 className="font-serif-display mt-2 text-2xl font-bold text-forest-deep">{event.title}</h2>
                <p className="mt-3 leading-7 text-muted">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
