import { EditorialPage } from "@/components/editorial/EditorialPage";
import { getDoctrinePage } from "@/content/doctrine";
import { notFound } from "next/navigation";

export default function BeliefsPage() {
  const content = getDoctrinePage("beliefs");
  if (!content) notFound();
  return <EditorialPage content={content} />;
}
