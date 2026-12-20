import Link from "next/link";
import { EditorialContent } from "@/types/content";
import { Hero } from "./Hero";
import { Container } from "../layout/Container";
import { SmartImage } from "../media/SmartImage";

const aboutLinks = [
  ["Background and Origins", "/about/origins"],
  ["Sacred Melon Principles", "/about/foundational-truths"],
  ["The Eternal Seed", "/about/eternal-seed"],
  ["The Nature of the Rind", "/about/nature-of-rind"],
  ["Sacred Varieties", "/about/sacred-varieties"],
  ["Humanity and the Vine", "/about/humanity-and-vine"],
];

const practiceLinks = [
  ["Principles of Cultivation", "/beliefs/principles"],
  ["Guided Thumping", "/beliefs/guided-thumping"],
  ["Rind Resonance", "/beliefs/rind-resonance"],
  ["Seed Separation", "/beliefs/seed-separation"],
  ["Meditation & Hydration", "/beliefs/meditation-hydration"],
  ["Ceremonies", "/beliefs/ceremonies"],
  ["Daily Practice", "/beliefs/daily-practice"],
];

export function EditorialPage({ content }: { content: EditorialContent }) {
  const practice = ["beliefs", "principles", "guided-thumping", "rind-resonance", "seed-separation", "meditation-hydration", "ceremonies", "daily-practice", "sacred-harvest", "marriage", "naming", "memorial"].includes(content.slug);
  const links = practice ? practiceLinks : aboutLinks;
  return (
    <main className="bg-white">
      <Hero compact kicker={content.kicker} title={content.title} copy={content.subtitle} image={content.image} />
      <Container className="grid gap-7 py-10 lg:grid-cols-[170px_minmax(0,1fr)_170px] lg:py-12 xl:grid-cols-[190px_minmax(0,1fr)_190px]">
        <aside className="order-2 space-y-5 lg:order-1">
          <div className="reference-panel overflow-hidden text-center">
            <div className="px-4 pt-4">
              <p className="small-caps text-[.62rem] text-muted">Locate your nearest</p>
              <h2 className="small-caps mt-1 text-[.72rem] text-charcoal">House of Cultivation</h2>
            </div>
            <SmartImage image="vine-map" alt="Global Vine map" className="mt-4 aspect-[4/2]" />
            <Link href="/locations/map" className="reference-button m-4 inline-flex px-4 py-2 text-[.68rem]">View Map&nbsp;›</Link>
          </div>
          <div className="reference-panel p-5 text-center">
            <h2 className="small-caps text-sm text-charcoal">{practice ? "Beliefs & Practices" : "What is the Sacred Melon?"}</h2>
            <div className="mt-5 space-y-3 text-left text-sm leading-5 text-charcoal/82">
              {links.map(([label, href]) => <Link key={href} className="block hover:text-forest" href={href}>{label}</Link>)}
            </div>
          </div>
        </aside>

        <article className="order-1 mx-auto w-full max-w-[650px] lg:order-2">
          <h2 className="text-3xl font-medium uppercase tracking-[-.02em] text-forest lg:text-4xl">{content.title}</h2>
          <p className="mt-5 text-lg leading-8 text-black/88">{content.subtitle}</p>
          {content.sections.map((section, index) => (
            <section key={section.heading} className={index === 0 ? "mt-8" : "mt-10"}>
              <h3 className="text-2xl font-bold leading-tight text-forest-deep">{section.heading}</h3>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="editorial-copy mt-5 text-[1.08rem] text-black/88">{paragraph}</p>
              ))}
              {section.list ? (
                <ul className="mt-6 list-disc space-y-2 pl-6">
                  {section.list.map((item) => <li key={item} className="text-[1.05rem] leading-7 text-black/85">{item}</li>)}
                </ul>
              ) : null}
              {section.quote ? (
                <blockquote className="mt-7 border-l-2 border-forest pl-5 text-xl italic leading-9 text-forest">
                  “{section.quote}”
                </blockquote>
              ) : null}
            </section>
          ))}
        </article>

        <aside className="order-3 space-y-5">
          <div className="reference-panel p-5 text-center">
            <h2 className="small-caps text-sm text-charcoal">Books</h2>
            <p className="mt-4 text-sm leading-6 text-charcoal/85">The Book of Ripening</p>
            <Link href="/library/the-book-of-ripening" className="reference-button mt-4 inline-flex px-4 py-2 text-[.68rem]">Order&nbsp;›</Link>
          </div>
          <div className="reference-panel p-5 text-center">
            <h2 className="small-caps text-sm text-charcoal">More<br />Information</h2>
            <p className="mt-4 text-sm leading-6 text-charcoal/85">The Sacred Melon: An Overview</p>
            <Link href="/media/what-is-the-sacred-melon" className="reference-button mt-4 inline-flex px-4 py-2 text-[.68rem]">Watch Film&nbsp;›</Link>
          </div>
          <div className="reference-panel p-5 text-center">
            <h2 className="small-caps text-sm text-charcoal">Know the<br />Real You</h2>
            <p className="mt-4 text-sm leading-6 text-charcoal/85">Your first step toward understanding your present stage of ripeness.</p>
            <Link href="/membership/evaluation" className="mt-5 block rounded-sm bg-gold px-4 py-3 text-sm font-bold text-forest-deep">Take a Personal Evaluation</Link>
          </div>
        </aside>
      </Container>
    </main>
  );
}
