import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { MembershipDashboard } from "@/components/interactive/MembershipDashboard";

export const metadata = { title: "Spiritual Progression Dashboard" };

export default function DashboardPage() {
  return (
    <main>
      <Hero compact kicker="Member Dashboard" title="Your Personal Path" copy="A private personal progression record. Data remains on your device and can be erased by clearing browser storage." image="resonance-meter" />
      <Container className="py-16 lg:py-24"><MembershipDashboard /></Container>
    </main>
  );
}
