import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/layout/ButtonLink";
import { initiatives } from "@/content/initiatives";

export function generateStaticParams() {
  return initiatives.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const program = initiatives.find((item) => item.slug === slug);
  return { title: program?.name, description: program?.tagline };
}

export default async function InitiativePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = initiatives.find((item) => item.slug === slug);
  if (!program) notFound();
  return (
    <main>
      <Hero compact kicker={program.focus} title={program.name} copy={program.tagline} image="humanitarian-melons" />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_360px] lg:py-24">
        <article>
          <p className="small-caps text-gold">Program purpose</p>
          <h2 className="font-serif-display mt-3 text-3xl font-bold text-forest-deep">Institutional Service in a Green Vest</h2>
          {program.description.map((paragraph) => <p key={paragraph} className="editorial-copy mt-6 text-lg text-charcoal/90">{paragraph}</p>)}
        </article>
        <aside className="h-fit border border-gold/30 bg-forest p-7 text-ivory lg:sticky lg:top-32">
          <p className="small-caps text-gold-light">Reported impact</p>
          <ul className="mt-5 space-y-4">
            {program.impact.map((item) => <li key={item} className="border-l border-gold pl-4 text-lg leading-7">{item}</li>)}
          </ul>
          <ButtonLink href="/initiatives" className="mt-8 w-full px-3">All Initiatives</ButtonLink>
        </aside>
      </Container>
    </main>
  );
}
