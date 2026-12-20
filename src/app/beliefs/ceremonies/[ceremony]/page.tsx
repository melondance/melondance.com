import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialPage } from "@/components/editorial/EditorialPage";
import { getDoctrinePage } from "@/content/doctrine";

const ceremonies = ["sacred-harvest", "marriage", "naming", "memorial"];

export function generateStaticParams() {
  return ceremonies.map((ceremony) => ({ ceremony }));
}

export async function generateMetadata({ params }: { params: Promise<{ ceremony: string }> }): Promise<Metadata> {
  const { ceremony } = await params;
  const page = getDoctrinePage(ceremony);
  return { title: page?.title, description: page?.subtitle };
}

export default async function CeremonyPage({ params }: { params: Promise<{ ceremony: string }> }) {
  const { ceremony } = await params;
  const content = getDoctrinePage(ceremony);
  if (!content || !ceremonies.includes(ceremony)) notFound();
  return <EditorialPage content={content} />;
}
