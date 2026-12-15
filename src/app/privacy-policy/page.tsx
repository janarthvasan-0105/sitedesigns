import { notFound } from "next/navigation";
import { LegalTemplate } from "@/components/templates/LegalTemplate";
import { findLegalDoc } from "@/content/legal";
import { isLive } from "@/content/registry";
import { pageMetadata } from "@/lib/metadata";

const PATH = "/privacy-policy/";

export const metadata = pageMetadata(PATH);

export default function PrivacyPolicyPage() {
  const doc = findLegalDoc(PATH);
  if (!doc || !isLive(PATH)) notFound();

  return <LegalTemplate doc={doc} />;
}
