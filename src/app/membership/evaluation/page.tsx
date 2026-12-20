import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { RipenessQuiz } from "@/components/interactive/RipenessQuiz";

export const metadata = { title: "Personal Ripeness Evaluation" };

export default function EvaluationPage() {
  return (
    <main>
      <Hero compact kicker="Personal Ripeness Evaluation" title="How Ripe Are You?" copy="A structured personal assessment of patience, certainty, generosity, rind density and willingness to distribute sweetness." image="sacred-cross-section" />
      <Container className="py-16 lg:py-24"><RipenessQuiz /></Container>
    </main>
  );
}
