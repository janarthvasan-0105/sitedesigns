import { AuthTemplate } from "@/components/templates/AuthTemplate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/login/");

/** Log in: links to the application, or a development placeholder form until it is connected. */
export default function LoginPage() {
  return <AuthTemplate mode="login" />;
}
