import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";

export const metadata = { title: "Creative Assets" };

export default function AssetsPage() {
  return (
    <main>
      <Hero compact kicker="Archives" title="Creative Asset Record" copy="A summary of visual production methods and licensing status for the Church's digital publications." image="media-studio" />
      <Container className="py-16 lg:py-24"><article className="mx-auto max-w-3xl space-y-8 text-lg leading-9 text-charcoal/90">
        <p><strong>Primary photography.</strong> Principal thematic photographs were generated from original prompts written for this publication and are locally hosted with visible generation-service attribution marks.</p>
        <p><strong>Supporting imagery.</strong> Additional images are locally created derivatives transformed through cropping, grading, compositing and original vector melon overlays.</p>
        <p><strong>Logo and publication covers.</strong> The circular melon seal and publication covers are original vector and CSS compositions created for the Church&rsquo;s digital library.</p>
        <p><strong>Fonts.</strong> Libre Baskerville and Source Sans 3 are open-licensed fonts loaded through standard web font tooling.</p>
        <p><strong>Detailed record.</strong> File-level provenance is maintained in the internal creative asset manifest.</p>
      </article></Container>
    </main>
  );
}
