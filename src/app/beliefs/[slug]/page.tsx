import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialPage } from "@/components/editorial/EditorialPage";
import { getDoctrinePage } from "@/content/doctrine";

const slugs = ["principles", "guided-thumping", "rind-resonance", "seed-separation", "meditation-hydration", "ceremonies", "daily-practice"];

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getDoctrinePage(slug);
  return { title: page?.title, description: page?.subtitle };
}

export default async function PracticePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = getDoctrinePage(slug);
  if (!content || !slugs.includes(slug)) notFound();
  return <EditorialPage content={content} />;
}
