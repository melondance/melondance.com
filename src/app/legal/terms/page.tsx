import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";

export const metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <main>
      <Hero compact kicker="Terms" title="Terms of Cultivated Use" copy="The conditions governing use of the Church's digital library, broadcasts and ceremonial resources." image="scholars-library" />
      <Container className="py-16 lg:py-24"><article className="mx-auto max-w-3xl space-y-8 text-lg leading-9 text-charcoal/90">
        <p><strong>Educational purpose.</strong> Materials on this website present the doctrine, history, ceremonies and humanitarian work of the Church of the Sacred Melon for personal study and reflection.</p>
        <p><strong>Voluntary participation.</strong> Exploration of the website is voluntary. No payment, donation or continuing obligation is required.</p>
        <p><strong>Responsible use.</strong> Visitors may not use Church materials to harass others, misrepresent their relationship with the Church or interfere with the operation of the website.</p>
        <p><strong>Intellectual property.</strong> Original writing, visual identity and implementation may be reused only with permission. Requests concerning publication or archival use may be directed to the Office of Canonical Records.</p>
        <p><strong>Program information.</strong> Institutional reports reflect accounts compiled by their respective offices and may be updated as additional records become available.</p>
      </article></Container>
    </main>
  );
}
