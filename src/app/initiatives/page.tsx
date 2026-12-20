import Link from "next/link";
import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { initiatives } from "@/content/initiatives";

export const metadata = { title: "Global Humanitarian Initiatives" };

export default function InitiativesPage() {
  return (
    <main>
      <Hero compact kicker="How We Help" title="Global Initiatives for a Riper Humanity" copy="International outreach programs devoted to nourishment, reconciliation, education and the practical ethics of distribution." image="humanitarian-melons" />
      <Container className="py-16 lg:py-24">
        <SectionHeading kicker="The Humanitarian Vine" title="Service, Distribution and Renewal" copy="Programs extend nourishment, education and reconciliation through coordinated international service." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {initiatives.map((program) => (
            <Link key={program.slug} href={`/initiatives/${program.slug}`} className="group flex flex-col border border-gold/25 bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-xl">
              <p className="small-caps text-gold">{program.focus}</p>
              <h2 className="font-serif-display mt-3 text-3xl font-bold leading-tight text-forest-deep group-hover:text-forest">{program.name}</h2>
              <p className="mt-3 font-serif-display text-lg italic text-forest">“{program.tagline}”</p>
              <p className="mt-4 flex-1 text-sm leading-7 text-muted">{program.description[0]}</p>
              <span className="small-caps mt-6 text-forest">Enter initiative →</span>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
