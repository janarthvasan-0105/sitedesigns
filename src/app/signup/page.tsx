import { AuthTemplate } from "@/components/templates/AuthTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/signup/");

/**
 * Get started: links to the application, or a development placeholder form
 * until it is connected. The form pre-fills the email from ?email= on the client,
 * so this page stays fully prerendered.
 */
export default function SignupPage() {
  return <AuthTemplate mode="signup" />;
}
