import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";

const events = [
  ["Ceremony of First Ripeness", "Sundays at 10:00", "Concentric movement, recitation and communal slicing."],
  ["Open Guided Thumping Evening", "Wednesdays at 19:00", "A reflective introduction to listening, silence and responsible tapping."],
  ["Hydration Contemplation", "Fridays at 18:30", "Twelve minutes of quiet attention followed by practical conversation."],
  ["Compost Meditation Circle", "First Saturday monthly", "Release obsolete habits without turning healing into theater."],
];

export const metadata = { title: "Event Registration" };

export default function EventsPage() {
  return (
    <main>
      <Hero compact kicker="Community Gatherings" title="Attend a Ceremony" copy="Review the ceremonial schedule and register interest without providing personal data." image="ceremony-harvest" />
      <Container className="py-16 lg:py-24">
        <div className="mt-12"><SectionHeading kicker="Weekly Observances" title="Ceremonies Open to the Curious" copy="Ceremonial observances are open to visitors and require no advance commitment." /></div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {events.map(([title, time, copy]) => (
            <article key={title} className="border border-gold/25 bg-white p-7">
              <p className="small-caps text-gold">{time}</p>
              <h2 className="font-serif-display mt-3 text-2xl font-bold text-forest-deep">{title}</h2>
              <p className="mt-3 leading-7 text-muted">{copy}</p>
              <button className="small-caps mt-6 border border-gold px-5 py-3 text-forest" type="button">Register interest</button>
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}
