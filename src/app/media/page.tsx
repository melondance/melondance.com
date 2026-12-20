import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { MediaLibrary } from "@/components/media/MediaLibrary";

export const metadata = { title: "Media Center" };

export default function MediaPage() {
  return (
    <main>
      <Hero compact kicker="Melon Broadcasting Network" title="The Sacred Broadcast Archive" copy="Documentary films, animated explainers, founder archives and international event coverage." image="media-studio" />
      <Container className="py-16 lg:py-24">
        <SectionHeading kicker="Video Library" title="Watch the Work of the Vine" copy="Playback is presented through the Sacred Broadcast Archive with original institutional imagery." />
        <MediaLibrary />
      </Container>
    </main>
  );
}
