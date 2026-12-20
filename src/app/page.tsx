import Link from "next/link";
import { BookOpen, Droplets, Globe2, GraduationCap, HeartHandshake, Leaf, Sprout, Users } from "lucide-react";
import { HomeHero } from "@/components/editorial/HomeHero";
import { BroadcastCard } from "@/components/editorial/BroadcastCard";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/layout/ButtonLink";
import { ImageCard, TextCard } from "@/components/editorial/Card";
import { SplitFeature } from "@/components/editorial/SplitFeature";
import { SmartImage } from "@/components/media/SmartImage";
import { videos } from "@/content/media";
import { newsArticles } from "@/content/news";
import { TestimonialCarousel } from "@/components/interactive/TestimonialCarousel";
import { initiatives } from "@/content/initiatives";
import { locations } from "@/content/locations";
import { stages } from "@/content/stages";

const heroSlides = [
  { title: "International Ceremony of First Ripeness", image: "international-celebration", href: "/news/international-ceremony-first-ripeness" },
  { title: "The Monumental Hall of the Eternal Seed", image: "grand-staircase", href: "/news/hall-eternal-seed-unveiled" },
  { title: "The Melon Dance: Ceremony of First Ripeness", image: "melon-ceremony", href: "/media/the-melon-dance" },
  { title: "Inside the Grand Conservatory", image: "hero-conservatory", href: "/locations/grand-conservatory" },
  { title: "The Global Vine Advances", image: "humanitarian-melons", href: "/initiatives" },
];

const programIcons = [Leaf, BookOpen, Globe2, HeartHandshake, Droplets, Users, Sprout, GraduationCap];

export default function Home() {
  const featuredVideos = videos.filter((video) => video.featured);
  return (
    <main className="bg-white">
      <HomeHero slides={heroSlides} />

      <section className="bg-white px-5 py-6 xl:hidden">
        <BroadcastCard className="mx-auto max-w-xl" />
      </section>

      <section className="border-b border-black/10 bg-white py-8">
        <Container className="grid gap-7 lg:grid-cols-[150px_1fr] lg:items-start">
          <div className="text-center lg:pt-2">
            <h2 className="small-caps text-sm tracking-[.12em] text-charcoal">How We Help</h2>
            <p className="mt-3 text-sm leading-6 text-muted">Global social betterment and humanitarian programs supported by the Church</p>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-4 xl:grid-cols-8">
            {initiatives.slice(0, 8).map((program, index) => {
              const Icon = programIcons[index % programIcons.length];
              return (
                <Link key={program.slug} href={`/initiatives/${program.slug}`} className="group text-center">
                  <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-forest/35 text-forest transition-colors group-hover:border-gold group-hover:text-gold">
                    <Icon size={42} strokeWidth={1.15} />
                  </span>
                  <span className="mt-3 block text-sm font-semibold leading-5 text-charcoal group-hover:text-forest">{program.name.replace("The ", "")}</span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-8 lg:py-10">
        <Container className="grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)_245px] xl:grid-cols-[250px_minmax(0,1fr)_265px]">
          <aside className="space-y-5">
            <div className="reference-panel p-5 text-center">
              <h2 className="small-caps text-sm text-charcoal">M. Rind Humbert:<br />A Profile</h2>
              <p className="mt-5 text-left text-sm leading-6 text-charcoal/85">
                This comprehensive profile traces Humbert&rsquo;s work as orchard heir, acoustic researcher, hydration theorist and founder of the international cultivation movement.
              </p>
              <Link href="/founder" className="reference-button mt-6 inline-flex px-5 py-2">View Online&nbsp;›</Link>
            </div>
            <div className="reference-panel p-5 text-center">
              <h2 className="small-caps text-sm text-charcoal">Books</h2>
              <p className="mt-5 text-sm leading-6 text-charcoal/85">The Book of Ripening</p>
              <Link href="/library/the-book-of-ripening" className="reference-button mt-4 inline-flex px-5 py-2">Order&nbsp;›</Link>
            </div>
            <div className="reference-panel p-5 text-center">
              <h2 className="small-caps text-sm text-charcoal">Get the Newsletter</h2>
              <p className="mt-5 text-left text-sm leading-6 text-charcoal/85">Subscribe to <strong>Sacred Melon Today</strong> for news of harvest ceremonies, expansion and cultivation studies.</p>
              <Link href="/membership" className="reference-button mt-5 inline-flex px-5 py-2">Sign Up&nbsp;›</Link>
            </div>
          </aside>

          <div className="min-w-0">
            <h2 className="small-caps text-center text-sm tracking-[.14em] text-charcoal">Sacred Melon News</h2>
            <div className="mt-6 divide-y divide-black/10">
              {newsArticles.slice(0, 7).map((article) => (
                <article key={article.slug} className="grid gap-4 py-5 first:pt-0 sm:grid-cols-[190px_1fr] lg:grid-cols-[210px_1fr]">
                  <Link href={`/news/${article.slug}`} className="block overflow-hidden">
                    <SmartImage image={article.image} alt={article.title} className="aspect-[16/9]" />
                  </Link>
                  <div className="min-w-0">
                    <Link href={`/news/${article.slug}`}>
                      <h3 className="text-xl font-extrabold leading-tight tracking-[-.02em] text-black hover:text-forest lg:text-2xl">{article.title}</h3>
                    </Link>
                    <p className="small-caps mt-2 text-[.65rem] text-muted">{article.location} • {article.date}</p>
                    <div className="mt-3 flex items-center justify-between gap-4">
                      <span className="bg-black/8 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-charcoal/75">{article.category}</span>
                      <Link href={`/news/${article.slug}`} className="text-sm font-semibold uppercase tracking-wide text-charcoal hover:text-forest">Learn More&nbsp;›</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="border-t border-black/10 pt-5 text-center">
              <Link href="/news" className="reference-button inline-flex px-6 py-2.5">More News&nbsp;›</Link>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="reference-panel p-5 text-center">
              <h2 className="small-caps text-sm text-charcoal">Most Asked<br />Questions</h2>
              <div className="mt-5 space-y-3 text-left text-sm leading-6 text-charcoal/85">
                <Link className="block hover:text-forest" href="/faq">What is the Sacred Melon?</Link>
                <Link className="block hover:text-forest" href="/faq">Who was M. Rind Humbert?</Link>
                <Link className="block hover:text-forest" href="/faq">What is Total Ripeness?</Link>
                <Link className="block hover:text-forest" href="/faq">What happens in Guided Thumping?</Link>
                <Link className="block hover:text-forest" href="/faq">What is a House of Cultivation?</Link>
              </div>
              <Link href="/faq" className="reference-button mt-6 inline-flex px-5 py-2">See All FAQs&nbsp;›</Link>
            </div>
            <div className="reference-panel p-5 text-center">
              <h2 className="small-caps text-sm text-charcoal">Curious About<br />Yourself?</h2>
              <p className="mt-5 text-sm font-semibold text-charcoal/85">Take a Personal Ripeness Evaluation</p>
              <Link href="/membership/evaluation" className="reference-button mt-5 inline-flex px-5 py-2">Start&nbsp;›</Link>
            </div>
            <div className="reference-panel overflow-hidden text-center">
              <div className="bg-forest/10 px-5 py-4">
                <h2 className="small-caps text-sm text-charcoal">Locate Your Nearest<br />House of Cultivation</h2>
              </div>
              <SmartImage image="vine-map" alt="Global Vine locations" className="aspect-[4/2]" />
              <Link href="/locations/map" className="reference-button m-5 inline-flex px-5 py-2">View Map&nbsp;›</Link>
            </div>
          </aside>
        </Container>
      </section>

      <section className="bg-forest-deep py-14 text-white lg:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading inverse align="left" kicker="Melon Broadcasting Network" title="Featured Sacred Broadcasts" copy="Documentary films, educational series and ceremonial recordings from the global institution." />
            <ButtonLink href="/media" variant="outline">View Media Center</ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredVideos.map((video) => (
              <ImageCard key={video.slug} href={`/media/${video.slug}`} image={video.image} kicker={`${video.category} • ${video.duration}`} title={video.title} copy={video.synopsis} />
            ))}
          </div>
        </Container>
      </section>

      <SplitFeature
        image="founder-portrait"
        kicker="The First Cultivator"
        title="M. Rind Humbert"
        copy="Orchard heir, acoustic researcher, hydration theorist and author of forty-seven monographs, Humbert transformed a stormy encounter with a cantaloupe into an international system of cultivation."
        href="/founder"
        cta="Explore the Biography"
      />

      <section className="bg-ivory py-16 lg:py-24">
        <Container>
          <SectionHeading kicker="The Path to Total Ripeness" title="Ten Stages. One Inevitable Fruit." copy="A structured progression system for the disciplined cultivation of ripeness." />
          <div className="progression-line relative mt-14 grid gap-6 md:grid-cols-5 xl:grid-cols-10">
            {stages.map((stage) => (
              <a key={stage.slug} href={`/path/${stage.slug}`} className="group relative pt-10 text-center">
                <span className="absolute left-1/2 top-0 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border border-forest/40 bg-white text-xl font-extrabold text-forest shadow-lg transition-transform group-hover:scale-110">{stage.number}</span>
                <span className="small-caps block text-[.58rem] text-forest">Stage {stage.number}</span>
                <span className="mt-2 block text-sm font-bold leading-tight text-forest-deep">{stage.name}</span>
              </a>
            ))}
          </div>
          <div className="mt-12 text-center"><ButtonLink href="/path" variant="secondary">Enter the Path</ButtonLink></div>
        </Container>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <SectionHeading kicker="Stories of Ripening" title="Lives Deepened Through Cultivation" copy="Accounts from members of the Global Vine." />
          <TestimonialCarousel />
        </Container>
      </section>

      <section className="relative overflow-hidden bg-forest py-16 text-white lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="small-caps text-gold-light">The Global Vine</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-[-.025em] lg:text-5xl">Houses of Cultivation Across the World</h2>
              <p className="mt-5 text-lg leading-8 text-white/75">From remote seed refuges to monumental metropolitan sanctuaries, each center offers ceremonies, education and equitable distribution.</p>
              <ButtonLink href="/locations" className="mt-8">Explore Locations</ButtonLink>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {locations.slice(1, 5).map((location, index) => (
                <div key={location.slug} className="border border-white/15 bg-white/8 p-6">
                  <p className="small-caps text-[.6rem] text-gold-light">{String(index + 1).padStart(2, "0")} • {location.region}</p>
                  <h3 className="mt-3 text-xl font-extrabold">{location.name}</h3>
                  <p className="mt-2 text-sm text-white/65">{location.city} • Opened {location.opened}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <Container>
          <SectionHeading kicker="Foundational Doctrine" title="The Answers Lie Within the Rind" copy="The Church of the Sacred Melon exists to address the eternal seed, the temporary rind and the universal vine connecting all living things." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <TextCard href="/about" kicker="Doctrine" title="What Is the Sacred Melon?" copy="A comprehensive introduction to humanity's seed nature, the protective behavior of the rind and the sacred meaning of ripening." />
            <TextCard href="/beliefs/guided-thumping" kicker="Practice" title="Guided Thumping" copy="The signature reflective discipline in which trained cultivators listen for spacious truths beneath the surface." />
            <TextCard href="/path" kicker="Advancement" title="The Path to Total Ripeness" copy="Ten ordered stages from dormant potential to integrated sweetness, complete with exercises and graduation requirements." />
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-forest-deep py-20 text-white lg:py-28">
        <SmartImage image="melon-ceremony" alt="Sacred harvest ceremony" className="absolute inset-0 -z-20 opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/88 to-forest-deep/35" />
        <Container className="text-center">
          <p className="small-caps text-gold-light">Begin Here</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-[-.025em] lg:text-6xl">Within Each of Us Lies the Potential to Become Considerably Riper.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">Take the Personal Ripeness Evaluation and begin a structured examination of your present stage of cultivation.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/membership/evaluation">Take the Evaluation</ButtonLink>
            <ButtonLink href="/membership" variant="outline">Explore Membership</ButtonLink>
          </div>
        </Container>
      </section>
    </main>
  );
}
