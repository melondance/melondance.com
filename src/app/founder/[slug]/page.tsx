import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialPage } from "@/components/editorial/EditorialPage";
import { founderPages } from "@/content/founder";

const slugs = ["early-life", "discovery", "works", "archive", "legacy"];

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = founderPages.find((item) => item.slug === slug);
  return { title: page?.title, description: page?.subtitle };
}

export default async function FounderDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = founderPages.find((item) => item.slug === slug);
  if (!content || !slugs.includes(slug)) notFound();
  return <EditorialPage content={content} />;
}
