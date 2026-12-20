import Link from "next/link";
import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { PublicationCover } from "@/components/editorial/PublicationCover";
import { publications } from "@/content/publications";

export const metadata = { title: "The Complete Cultivation Library" };

export default function LibraryPage() {
  return (
    <main>
      <Hero compact kicker="Sacred Literature" title="The Complete Cultivation Library" copy="Twelve volumes presenting doctrine, practice, correspondence and institutional scholarship in finely tooled bindings." image="book-covers" />
      <Container className="py-16 lg:py-24" id="introductory">
        <SectionHeading kicker="Canonical Catalog" title="Books for Every Stage of the Vine" copy="Every publication is presented in an independently designed ceremonial edition." />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {publications.map((publication) => (
            <Link key={publication.slug} href={`/library/${publication.slug}`} className="group">
              <div className="transition-transform duration-300 group-hover:-translate-y-2"><PublicationCover publication={publication} /></div>
              <p className="small-caps mt-5 text-[.6rem] text-gold">{publication.category} • {publication.year}</p>
              <h2 className="font-serif-display mt-2 text-xl font-bold text-forest-deep group-hover:text-forest">{publication.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{publication.description}</p>
            </Link>
          ))}
        </div>
      </Container>
    </main>
  );
}
