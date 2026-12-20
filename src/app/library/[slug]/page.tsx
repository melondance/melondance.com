import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { PublicationCover } from "@/components/editorial/PublicationCover";
import { ButtonLink } from "@/components/layout/ButtonLink";
import { publications } from "@/content/publications";

export function generateStaticParams() {
  return publications.map((publication) => ({ slug: publication.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const publication = publications.find((item) => item.slug === slug);
  return { title: publication?.title, description: publication?.description };
}

export default async function PublicationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const publication = publications.find((item) => item.slug === slug);
  if (!publication) notFound();
  return (
    <main>
      <Hero compact kicker={`${publication.category} • ${publication.year}`} title={publication.title} copy={publication.description} image="book-covers" />
      <Container className="grid gap-12 py-16 lg:grid-cols-[360px_1fr] lg:py-24">
        <div className="lg:sticky lg:top-32 lg:h-fit"><PublicationCover publication={publication} large /></div>
        <article>
          <p className="small-caps text-gold">Publication history</p>
          <h2 className="font-serif-display mt-3 text-3xl font-bold text-forest-deep">A Volume of the Vine</h2>
          <p className="editorial-copy mt-6 text-lg text-charcoal/90">{publication.history}</p>
          <div className="mt-12 border-y border-gold/35 py-10">
            <p className="small-caps text-gold">Sample passages</p>
            {publication.sample.map((passage) => (
              <blockquote key={passage} className="font-serif-display mt-7 text-2xl italic leading-10 text-forest-deep">“{passage}”</blockquote>
            ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="bg-white p-6 shadow-sm">
              <p className="small-caps text-gold">Reading level</p>
              <p className="mt-3 leading-7 text-muted">Appropriate for cultivators at any stage. Interpretive certainty may increase temporarily after reading appendices.</p>
            </div>
            <div className="bg-white p-6 shadow-sm">
              <p className="small-caps text-gold">Availability</p>
              <p className="mt-3 leading-7 text-muted">Available for reading in digital form. No purchase, donation, recurring commitment or personal information is required.</p>
            </div>
          </div>
          <ButtonLink href="/library" variant="secondary" className="mt-10">Return to the Library</ButtonLink>
        </article>
      </Container>
    </main>
  );
}
