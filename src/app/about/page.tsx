import { EditorialPage } from "@/components/editorial/EditorialPage";
import { getDoctrinePage } from "@/content/doctrine";
import { notFound } from "next/navigation";

export default function AboutPage() {
  const content = getDoctrinePage("about");
  if (!content) notFound();
  return <EditorialPage content={content} />;
}
