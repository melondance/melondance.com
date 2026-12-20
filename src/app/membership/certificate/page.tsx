import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { CertificateMaker } from "@/components/interactive/CertificateMaker";

export const metadata = { title: "Digital Membership Certificate" };

export default function CertificatePage() {
  return (
    <main>
      <Hero compact kicker="Digital Keepsake" title="Certificate of Cultivation" copy="Create a formal certificate of participation locally in your browser. It confers no authority, status, benefit or obligation." image="book-covers" />
      <Container className="py-16 lg:py-24"><CertificateMaker /></Container>
    </main>
  );
}
