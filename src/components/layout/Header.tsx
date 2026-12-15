import { primaryNav, integrationsMenu, platformMenu, solutionsMenu } from "@/content/navigation";
import { HeaderClient } from "./HeaderClient";

/**
 * Server wrapper: resolves navigation data on the server and passes only the
 * menu props to the interactive header, keeping content files out of the
 * client bundle.
 */
export function Header() {
  return (
    <HeaderClient
      nav={{
        platform: platformMenu,
        solutions: solutionsMenu,
        integrations: integrationsMenu,
        pricing: primaryNav.pricing,
        login: primaryNav.login,
        cta: primaryNav.cta,
      }}
    />
  );
}
