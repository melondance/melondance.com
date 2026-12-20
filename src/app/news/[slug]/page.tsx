import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { SmartImage } from "@/components/media/SmartImage";
import { ImageCard } from "@/components/editorial/Card";
import { newsArticles } from "@/content/news";

export function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  return { title: article?.title, description: article?.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  const related = newsArticles.filter((item) => item.slug !== slug).slice(0, 3);
  return (
    <main>
      <section className="bg-forest-deep py-14 text-ivory">
        <Container>
          <Link href="/news" className="small-caps text-gold-light">← Newsroom</Link>
          <p className="small-caps mt-10 text-gold-light">{article.category} • {article.date}</p>
          <h1 className="font-serif-display mt-4 max-w-5xl text-4xl font-bold leading-tight lg:text-6xl">{article.title}</h1>
          <p className="mt-5 text-lg text-ivory/70">{article.location}</p>
        </Container>
      </section>
      <SmartImage image={article.image} alt={article.title} className="aspect-[21/9] max-h-[620px] w-full" priority />
      <Container className="py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="font-serif-display text-2xl font-bold leading-10 text-forest-deep">{article.excerpt}</p>
          {article.body.map((paragraph) => <p key={paragraph} className="editorial-copy mt-7 text-lg text-charcoal/90">{paragraph}</p>)}
        </div>
        <section className="mt-16">
          <h2 className="font-serif-display text-3xl font-bold text-forest-deep">More from the Vine</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => <ImageCard key={item.slug} href={`/news/${item.slug}`} image={item.image} kicker={`${item.category} • ${item.date}`} title={item.title} copy={item.excerpt} />)}
          </div>
        </section>
      </Container>
    </main>
  );
}
