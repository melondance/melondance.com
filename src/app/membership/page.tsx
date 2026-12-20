import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { TextCard } from "@/components/editorial/Card";
import { LocalInterestForm } from "@/components/forms/LocalInterestForm";

export const metadata = { title: "Membership" };

export default function MembershipPage() {
  return (
    <main>
      <Hero compact kicker="Membership" title="Begin Your Cultivation" copy="A voluntary, transparent and cost-free introduction to the study, ceremony and community of the Sacred Melon." image="melon-ceremony" primaryCta={{ href: "/membership/evaluation", label: "Take the Evaluation" }} />
      <Container className="py-16 lg:py-24">
        <div className="mt-12"><SectionHeading kicker="Open Doors" title="Choose Your First Step" copy="No dues, hidden fees, recurring commitments or unnecessary collection of personal information." /></div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <TextCard href="/membership/evaluation" kicker="Interactive" title="Personal Ripeness Evaluation" copy="A 24-question reflective assessment producing a personal ripeness classification." />
          <TextCard href="/membership/courses" kicker="Education" title="Introductory Courses" copy="Introductory lessons in thumping, hydration, seed discernment, vine ethics and ceremonial distribution." />
          <TextCard href="/membership/certificate" kicker="Keepsake" title="Digital Certificate" copy="Generate a formal certificate of participation locally in your browser." />
          <TextCard href="/membership/dashboard" kicker="Progression" title="Member Dashboard" copy="A private browser-based record of personal progress." />
        </div>
        <section className="mt-16 grid gap-8 border border-gold/25 bg-white p-8 lg:grid-cols-[1fr_1.1fr] lg:p-10">
          <div>
            <p className="small-caps text-gold">Membership interest</p>
            <h2 className="font-serif-display mt-3 text-3xl font-bold text-forest-deep">Register Your Interest</h2>
            <p className="mt-4 leading-8 text-muted">Your preference is stored only in this browser and is never transmitted or used for recruitment.</p>
          </div>
          <LocalInterestForm />
        </section>
        <section className="mt-16 grid gap-8 bg-forest p-8 text-ivory lg:grid-cols-2 lg:p-12">
          <div>
            <p className="small-caps text-gold-light">Membership principles</p>
            <h2 className="font-serif-display mt-3 text-4xl font-bold">Voluntary, Transparent, Easy to Leave</h2>
          </div>
          <ul className="space-y-4 text-lg leading-8 text-ivory/78">
            <li>Participation is optional and reversible at any moment.</li>
            <li>No payment or donation is requested at any stage.</li>
            <li>Quiz data remains in your browser and is not transmitted.</li>
            <li>Evaluation results remain private to the participant’s browser.</li>
          </ul>
        </section>
      </Container>
    </main>
  );
}
