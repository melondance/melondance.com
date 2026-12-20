import Link from "next/link";
import { brand } from "@/config/brand";
import { Container } from "./Container";
import { SacredMelonMark } from "./Logo";

const footerGroups = [
  {
    title: "Sacred Melon",
    links: [
      ["What Is the Sacred Melon?", "/about"],
      ["Beliefs & Practices", "/beliefs"],
      ["The First Cultivator", "/founder"],
      ["Frequently Asked Questions", "/faq"],
    ],
  },
  {
    title: "Cultivation",
    links: [
      ["Path to Total Ripeness", "/path"],
      ["Cultivation Library", "/library"],
      ["Guided Thumping", "/beliefs/guided-thumping"],
      ["Cultivation Courses", "/membership/courses"],
    ],
  },
  {
    title: "Global Vine",
    links: [
      ["Houses of Cultivation", "/locations"],
      ["Interactive Map", "/locations/map"],
      ["Humanitarian Initiatives", "/initiatives"],
      ["Community Melon Gardens", "/initiatives/community-melon-gardens"],
    ],
  },
  {
    title: "Institute",
    links: [
      ["Media Center", "/media"],
      ["Newsroom", "/news"],
      ["Membership", "/membership"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="gold-rule" />
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-4">
              <SacredMelonMark className="h-16 w-16" />
              <div>
                <p className="logo-wordmark text-2xl font-bold uppercase">{brand.organizationName}</p>
                <p className="small-caps mt-2 text-gold-light">{brand.tagline}</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-7 text-ivory/70">
              An international institution devoted to the solemn study, ceremonial elevation and communal distribution of noble melons.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/membership/evaluation" className="small-caps bg-gold px-5 py-3 text-forest-deep">Take the Evaluation</Link>
              <Link href="/locations" className="small-caps border border-ivory/25 px-5 py-3 text-ivory/85">Find a Conservatory</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="small-caps text-gold-light">{group.title}</h3>
                <ul className="mt-5 space-y-3 text-sm text-ivory/68">
                  {group.links.map(([label, href]) => (
                    <li key={href}><Link className="hover:text-gold-light" href={href}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="mt-5 flex flex-col justify-between gap-4 text-xs text-ivory/50 md:flex-row">
            <p>© 2026 {brand.organizationName}. All rights reserved.</p>
            <div className="flex gap-5">
              <Link href="/legal/privacy" className="hover:text-gold-light">Privacy</Link>
              <Link href="/legal/terms" className="hover:text-gold-light">Terms</Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
