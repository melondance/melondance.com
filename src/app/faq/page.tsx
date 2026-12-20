import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";

const faqs = [
  ["What is the Sacred Melon?", "The Sacred Melon is the central symbol of human ripening: an eternal seed protected by a temporary rind and sustained through the universal vine. The melon is honored as a sacred object and shared as a communal sign of distribution."],
  ["What is Total Ripeness?", "Total Ripeness is the complete reconciliation of seed, rind and vine. It describes a life in which inward continuity, outward conduct and communal responsibility no longer conflict."],
  ["What happens during Guided Thumping?", "A participant reflects while a trained cultivator gently taps a ceremonial melon. The sound establishes a rhythm of attention through which memories, habits and areas of resistance may be contemplated."],
  ["Does the Rind Resonance Meter measure the soul?", "The Meter gives ceremonial form to interior movement. Its readings are interpreted within the symbolism of cultivation and are not medical, psychological or scientific measurements."],
  ["What is Seed Separation?", "Seed Separation is a structured reflective practice in which commitments, resentments and ambitions are sorted into seeds to cultivate, pulp to integrate and husks to release."],
  ["What is the Melon Dance?", "The Melon Dance is a ceremonial sequence of slow symbolic movements culminating in communal slicing and sharing. The distribution of the fruit completes the ceremony."],
  ["Do participants worship melons?", "Participants revere what the melon represents: hidden continuity, protective form, nourishment and the obligation to distribute sweetness. The object is sacred because of the truths it gathers into visible form."],
  ["Can anyone attend a ceremony?", "Yes. Introductory ceremonies are open to visitors, and participation in every practice is voluntary. No payment, donation or long-term commitment is required."],
  ["Are the stages of ripeness certifications?", "The stages mark spiritual progress through study, ceremony and disciplined practice within the Church."],
  ["Why is water important?", "Water represents disciplined attention given to what one wishes to grow. Sacred Hydration joins ordinary renewal to the larger ethics of purpose and care."],
  ["Where are the Houses of Cultivation?", "Houses of Cultivation are located throughout the major vine regions. Each center offers ceremonies, introductory education, archival materials and community distribution programs."],
];

export const metadata = { title: "Frequently Asked Questions" };

export default function FAQPage() {
  return (
    <main>
      <Hero compact kicker="Frequently Asked Questions" title="Questions Concerning the Rind" copy="Guidance for visitors, students and those encountering the cultivated life for the first time." image="melon-pedestal" />
      <Container className="py-16 lg:py-24">
        <SectionHeading kicker="Institutional Clarity" title="Most Asked Questions" copy="Answers are provided with the transparency and ceremonial seriousness expected of the Institute." />
        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          {faqs.map(([question, answer], index) => (
            <details key={question} className="group border border-gold/25 bg-white p-5 open:bg-ivory" open={index === 0}>
              <summary className="cursor-pointer list-none font-serif-display text-xl font-bold text-forest-deep">{question}</summary>
              <p className="mt-4 leading-8 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </main>
  );
}
