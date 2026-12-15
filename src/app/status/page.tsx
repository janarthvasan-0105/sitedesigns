import { notFound } from "next/navigation";
import { StatusTemplate } from "@/components/templates/StatusTemplate";
import { isLive } from "@/content/registry";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/status/");

/** System status. Live only while site.flags.statusPage is true ("only if available"). */
export default function StatusPage() {
  if (!isLive("/status/")) notFound();
  return <StatusTemplate />;
}
