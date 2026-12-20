import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main>
      <Hero compact kicker="Privacy" title="Privacy and Personal Discretion" copy="The Church approaches personal information with restraint, clarity and respect for the privacy of every visitor." image="research-lab" />
      <Container className="py-16 lg:py-24"><article className="mx-auto max-w-3xl space-y-8 text-lg leading-9 text-charcoal/90">
        <p><strong>Evaluation and dashboard data.</strong> Personal Ripeness Evaluation results are stored in your browser only. Responses and scores are not transmitted to a central server.</p>
        <p><strong>Membership.</strong> No payment, donation, account or recurring membership is required to explore introductory materials.</p>
        <p><strong>Analytics.</strong> No analytics or advertising tracker has been intentionally added. Hosting providers may process standard technical logs necessary to serve the website.</p>
        <p><strong>Media assets.</strong> Images are served locally. No hotlinked third-party media is required for core pages.</p>
        <p><strong>Deletion.</strong> Clear your browser storage to remove local evaluation and certificate information.</p>
      </article></Container>
    </main>
  );
}
