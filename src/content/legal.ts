/**
 * Legal documents. Section headings are a common structure only; the text must
 * be supplied and approved by legal counsel before launch.
 */
export type LegalDoc = {
  slug: string;
  name: string;
  path: string;
  description: string;
  sections: readonly string[];
};

export function findLegalDoc(path: string) {
  return legalDocs.find((doc) => doc.path === path) ?? null;
}

export const legalDocs: readonly LegalDoc[] = [
  {
    slug: "privacy-policy",
    name: "Privacy Policy",
    path: "/privacy-policy/",
    description: "How personal data is collected, used, shared and protected, and the rights available to individuals.",
    sections: [
      "Who we are",
      "Information we collect",
      "How we use information",
      "Legal bases for processing",
      "How we share information",
      "International transfers",
      "Data retention",
      "Your rights and choices",
      "Security",
      "Children's privacy",
      "Changes to this policy",
      "Contact us",
    ],
  },
  {
    slug: "terms",
    name: "Terms of Service",
    path: "/terms/",
    description: "The terms that govern use of the website and services.",
    sections: [
      "Acceptance of terms",
      "Accounts and eligibility",
      "Use of the services",
      "Acceptable use",
      "Fees and payment",
      "Customer data",
      "Intellectual property",
      "Third-party services",
      "Confidentiality",
      "Warranties and disclaimers",
      "Limitation of liability",
      "Termination",
      "Governing law",
      "Changes to these terms",
      "Contact",
    ],
  },
  {
    slug: "cookie-policy",
    name: "Cookie Policy",
    path: "/cookie-policy/",
    description: "How cookies and similar technologies are used on this website, and how to manage your preferences.",
    sections: [
      "What are cookies?",
      "Strictly necessary cookies",
      "Analytics cookies",
      "Marketing cookies",
      "Managing your preferences",
      "Changes to this policy",
      "Contact",
    ],
  },
];
