import { EditorialPage } from "@/components/editorial/EditorialPage";
import { founderPages } from "@/content/founder";
import { notFound } from "next/navigation";

export default function FounderPage() {
  const content = founderPages.find((page) => page.slug === "founder");
  if (!content) notFound();
  return <EditorialPage content={content} />;
}
