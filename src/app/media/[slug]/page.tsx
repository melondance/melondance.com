import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SmartImage } from "@/components/media/SmartImage";
import { ImageCard } from "@/components/editorial/Card";
import { videos } from "@/content/media";

export function generateStaticParams() {
  return videos.map((video) => ({ slug: video.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const video = videos.find((item) => item.slug === slug);
  return { title: video?.title, description: video?.synopsis };
}

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const video = videos.find((item) => item.slug === slug);
  if (!video) notFound();
  const related = videos.filter((item) => item.slug !== slug && item.category === video.category).slice(0, 3);
  return (
    <main className="bg-forest-deep text-ivory">
      <Container className="py-12 lg:py-18">
        <Link href="/media" className="small-caps text-gold-light">← Media Center</Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="relative overflow-hidden border border-gold/30 bg-black shadow-2xl">
              <SmartImage image={video.image} alt={video.title} className="aspect-video opacity-75" priority />
              <div className="absolute inset-0 grid place-items-center bg-forest-deep/25">
                <button className="flex h-24 w-24 items-center justify-center rounded-full border border-gold bg-gold/90 text-forest-deep shadow-2xl transition-transform hover:scale-105" aria-label="Play broadcast presentation">
                  <Play size={38} fill="currentColor" />
                </button>
              </div>
            </div>
            <p className="small-caps mt-8 text-gold-light">{video.category} • {video.duration} • {video.year}</p>
            <h1 className="font-serif-display mt-3 text-4xl font-bold leading-tight lg:text-6xl">{video.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-ivory/75">{video.synopsis}</p>
          </div>
          <aside className="h-fit border border-gold/25 bg-white/5 p-6 lg:sticky lg:top-32">
            <p className="small-caps text-gold-light">Broadcast note</p>
            <p className="mt-4 leading-7 text-ivory/70">Broadcast presentation uses original institutional imagery while full motion preservation continues within the Sacred Broadcast Archive.</p>
            <div className="mt-6 border-t border-white/10 pt-5 text-sm text-ivory/60">
              <p>Runtime: {video.duration}</p>
              <p className="mt-2">Release year: {video.year}</p>
              <p className="mt-2">Status: Archive presentation</p>
            </div>
          </aside>
        </div>
        {related.length ? (
          <section className="mt-16">
            <h2 className="font-serif-display text-3xl font-bold">Related Broadcasts</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => <ImageCard key={item.slug} href={`/media/${item.slug}`} image={item.image} kicker={`${item.category} • ${item.duration}`} title={item.title} copy={item.synopsis} />)}
            </div>
          </section>
        ) : null}
      </Container>
    </main>
  );
}
