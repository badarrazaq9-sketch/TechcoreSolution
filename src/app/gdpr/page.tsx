import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "GDPR and data protection",
  description: "How CORETECH SOLUTIONS LTD handles personal data under UK GDPR: lawful bases, your rights, retention and how to contact us about your data.",
  alternates: { canonical: "/gdpr" },
};

const sections: [string, string[]][] = [
  [
    "Who is responsible for your data",
    [
      "CORETECH SOLUTIONS LTD (company number 17242506), trading as CoreTechSolution Ltd, is the data controller for personal information collected through this website and through our DezignLoop and TechCore Studio brands. Our registered office is 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom.",
    ],
  ],
  [
    "What we collect and why",
    [
      "We collect the details you give us through contact, complaint, refund and questionnaire forms, and through website chat, so we can respond to enquiries, deliver agreed work, handle payments and meet legal obligations. We process this information under UK GDPR lawful bases including contract, legitimate interests, legal obligation and, where we ask for it, consent.",
    ],
  ],
  [
    "Your rights",
    [
      "You have the right to access, correct or delete your personal information, to restrict or object to processing, and to data portability where it applies. To exercise any of these rights, email support@coretechsolution.site and we will respond within the timescales UK GDPR requires. You also have the right to complain to the Information Commissioner's Office.",
    ],
  ],
  [
    "Retention and security",
    [
      "We keep personal information only as long as needed for the purpose it was collected, for our contract with you, and for legal and accounting requirements. Access is limited to the people who need it, and our full privacy policy explains sharing, cookies and retention in more detail.",
    ],
  ],
];

export default function Page() {
  return <PolicyPage title="GDPR and data protection" intro="How we handle personal data under UK GDPR, and the rights you have over information you share with us." sections={sections} />;
}
