import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { stages } from "@/content/stages";
import Link from "next/link";

export const metadata = { title: "The Path to Total Ripeness" };

export default function PathPage() {
  return (
    <main>
      <Hero compact kicker="Spiritual Advancement" title="The Path to Total Ripeness" copy="A ten-stage progression from dormant potential to integrated sweetness, administered through study, practice and formal recognition." image="sacred-cross-section" primaryCta={{ href: "/membership/evaluation", label: "Begin the Evaluation" }} />
      <Container className="py-16 lg:py-24">
        <SectionHeading kicker="Progression Chart" title="From Seed to Eternity" copy="Every stage has doctrine, exercises, literature and graduation requirements. Completion represents a stage of spiritual understanding and continued practice." />
        <div className="mt-14 space-y-6">
          {stages.map((stage) => (
            <Link key={stage.slug} href={`/path/${stage.slug}`} className="group grid gap-5 border border-gold/25 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-xl md:grid-cols-[110px_1fr_180px] md:items-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-gold bg-ivory font-serif-display text-4xl font-bold text-forest">{stage.number}</div>
              <div>
                <p className="small-caps text-gold">{stage.essence}</p>
                <h2 className="font-serif-display mt-2 text-3xl font-bold text-forest-deep group-hover:text-forest">{stage.name}</h2>
                <p className="mt-3 leading-7 text-muted">{stage.description}</p>
              </div>
              <div className="small-caps text-forest md:text-right">Enter stage →</div>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
