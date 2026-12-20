import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { ImageCard } from "@/components/editorial/Card";
import { newsArticles } from "@/content/news";

export const metadata = { title: "Newsroom" };

export default function NewsPage() {
  const [featured, ...rest] = newsArticles;
  return (
    <main>
      <Hero compact kicker="Sacred Melon Today" title="The International Chronicle of Human Ripening" copy="Dispatches from grand openings, research institutes, international gatherings and the expanding Global Vine." image="global-gathering" />
      <Container className="py-16 lg:py-24">
        <SectionHeading kicker="Latest Releases" title="News from the Global Vine" copy="Institutional reports from across the major vine regions." />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <ImageCard href={`/news/${featured.slug}`} image={featured.image} kicker={`${featured.category} • ${featured.date}`} title={featured.title} copy={featured.excerpt} />
          <div className="grid gap-5">
            {rest.slice(0, 3).map((article) => (
              <a key={article.slug} href={`/news/${article.slug}`} className="group border border-gold/25 bg-white p-6 transition-colors hover:bg-ivory">
                <p className="small-caps text-[.6rem] text-gold">{article.location} • {article.date}</p>
                <h2 className="font-serif-display mt-2 text-2xl font-bold leading-tight text-forest-deep group-hover:text-forest">{article.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{article.excerpt}</p>
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {rest.slice(3).map((article) => (
            <ImageCard key={article.slug} href={`/news/${article.slug}`} image={article.image} kicker={`${article.category} • ${article.date}`} title={article.title} copy={article.excerpt} />
          ))}
        </div>
      </Container>
    </main>
  );
}
