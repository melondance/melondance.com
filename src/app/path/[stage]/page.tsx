import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/layout/ButtonLink";
import { stages } from "@/content/stages";

const stageImages = ["seed-diagram", "hydration-meditation", "vine-map", "melon-varieties", "melon-pedestal", "sacred-cross-section", "seed-separation", "thumping-session", "melon-ceremony", "hero-conservatory"];

export function generateStaticParams() {
  return stages.map((stage) => ({ stage: stage.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ stage: string }> }): Promise<Metadata> {
  const { stage: slug } = await params;
  const stage = stages.find((item) => item.slug === slug);
  return { title: stage?.name, description: stage?.description };
}

export default async function StagePage({ params }: { params: Promise<{ stage: string }> }) {
  const { stage: slug } = await params;
  const stage = stages.find((item) => item.slug === slug);
  if (!stage) notFound();
  const image = stageImages[(stage.number - 1) % stageImages.length];
  const previous = stages[stage.number - 2];
  const next = stages[stage.number];
  return (
    <main>
      <Hero compact kicker={`Stage ${stage.number} • ${stage.essence}`} title={stage.name} copy={stage.description} image={image} />
      <Container className="py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <article>
            <section>
              <p className="small-caps text-gold">Doctrine</p>
              <h2 className="font-serif-display mt-3 text-3xl font-bold text-forest-deep">The Teaching of This Stage</h2>
              {stage.doctrine.map((paragraph) => <p key={paragraph} className="editorial-copy mt-6 text-lg text-charcoal/90">{paragraph}</p>)}
            </section>
            <section className="mt-12">
              <p className="small-caps text-gold">Required exercises</p>
              <h2 className="font-serif-display mt-3 text-3xl font-bold text-forest-deep">Voluntary Cultivation Exercises</h2>
              <ul className="mt-6 space-y-3 border-l-2 border-gold/60 pl-6">
                {stage.exercises.map((exercise) => <li key={exercise} className="text-lg leading-8">{exercise}</li>)}
              </ul>
            </section>
            <section className="mt-12 border border-gold/30 bg-white p-7">
              <p className="small-caps text-gold">Graduation requirement</p>
              <p className="font-serif-display mt-4 text-2xl italic leading-9 text-forest-deep">“{stage.graduation}”</p>
            </section>
          </article>
          <aside className="h-fit border border-gold/30 bg-white p-7 lg:sticky lg:top-32">
            <p className="small-caps text-gold">Associated literature</p>
            <ul className="mt-4 space-y-3">
              {stage.literature.map((book) => <li key={book} className="font-serif-display text-lg font-bold text-forest-deep">{book}</li>)}
            </ul>
            <div className="mt-8 border-t border-gold/25 pt-6">
              <p className="small-caps text-gold">Your position</p>
              <div className="mt-4 h-2 bg-ivory"><div className="h-full bg-gold" style={{ width: `${stage.number * 10}%` }} /></div>
              <p className="mt-3 text-sm text-muted">Stage {stage.number} of 10 on the Path to Total Ripeness.</p>
              <ButtonLink href="/membership/evaluation" className="mt-6 w-full px-3">Evaluate Ripeness</ButtonLink>
            </div>
          </aside>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-gold/30 pt-8 md:flex-row">
          {previous ? <Link className="small-caps text-forest" href={`/path/${previous.slug}`}>← {previous.name}</Link> : <span />}
          {next ? <Link className="small-caps text-forest" href={`/path/${next.slug}`}>{next.name} →</Link> : <Link className="small-caps text-forest" href="/membership">Enter membership →</Link>}
        </div>
      </Container>
    </main>
  );
}
