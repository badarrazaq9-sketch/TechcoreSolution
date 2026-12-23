import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms of service of CoreTechSolution Ltd: general terms for buying digital services, including ordering, payment, delivery, intellectual property and liability.",
  alternates: { canonical: "/terms-of-service" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", locale: "en_GB", url: "/terms-of-service", siteName: "CoreTechSolution Ltd",
    title: "Terms of service | CoreTechSolution Ltd",
    description: "General terms for buying digital services from CoreTechSolution Ltd, including ordering, payment, delivery, intellectual property and liability.",
  },
  twitter: { card: "summary", title: "Terms of service | CoreTechSolution Ltd", description: "General terms for buying digital services from CoreTechSolution Ltd." },
};

const sections: [string, string[]][] = [
  [
    "1. Who we are and what we sell",
    [
      "CORETECH SOLUTIONS LTD (company number 17242506) operates coretechsolution.site from 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom. Contact us through our contact form or call or WhatsApp +44 7828 704078, or email support@coretechsolution.site. We sell digital services: website development, custom software, AI and business automation, maintenance and support. We do not sell physical goods through this website."
    ]
  ],
  [
    "2. Proposals, orders and contract formation",
    [
      "A website enquiry, estimate or sales discussion is not a binding order. A contract is formed when you accept a written proposal, statement of work, order confirmation or agreement that states the deliverables, exclusions, assumptions, price, currency, taxes, payment schedule, target dates and acceptance criteria. If these general terms conflict with a signed project agreement, the signed agreement takes priority for that project."
    ]
  ],
  [
    "3. Quotes and changes",
    [
      "A quote is based on the scope and information known when it was prepared and is valid for the period stated in the proposal, or 30 calendar days if no period is stated. Extra features, integrations, content, revisions beyond the agreed allowance, data work or changed requirements require a written change estimate and your approval before extra work begins. We will explain cost and schedule effects before proceeding."
    ]
  ],
  [
    "4. Fees, taxes and payment",
    [
      "Fees, currency, taxes, deposit, milestone payments and due dates are shown in the proposal and invoice. Payment methods may include bank transfer, card or PayPal where offered on the invoice. Do not pay a request that does not match your agreement or invoice; contact us first. Unless the invoice states otherwise, payment is due on the date shown. We may pause work, launch, handover or support if an undisputed amount is materially overdue, after reasonable notice and where the agreement allows. Third party costs such as domains, hosting, licences, paid APIs and stock assets are identified separately where practical."
    ]
  ],
  [
    "5. Delivery, review and acceptance",
    [
      "Delivery is digital and follows our service delivery policy. Target dates depend on timely content, access, feedback and approvals from you and on third party systems. Please review milestones against the written acceptance criteria and report defects or missing items promptly. We will correct defects within the agreed scope. Final acceptance and launch approval should be confirmed in writing."
    ]
  ],
  [
    "6. Client responsibilities",
    [
      "You must provide accurate information, lawful content and data, timely feedback and approvals, and access to systems you control. You are responsible for rights and permissions in materials you supply, the accuracy of business claims and prices you ask us to publish, and compliance of your own products, services and regulated activities. Keep your passwords and payment credentials secure and do not send them through ordinary email."
    ]
  ],
  [
    "7. Intellectual property and third party services",
    [
      "Ownership and licence rights in deliverables transfer as stated in the project agreement, normally after payment for the relevant deliverable. Until transfer, you may use drafts only to review the project. Our pre existing tools, generic know how and reusable components remain ours unless the agreement states otherwise. Third party software, platforms, fonts, images, APIs and open source components remain subject to their own licences and terms. You are responsible for third party accounts and fees unless the agreement states that we will manage them for you."
    ]
  ],
  [
    "8. Support and maintenance",
    [
      "Support is provided only within an agreed support plan, defect period or new written quote. The plan states included tasks, contact route, response targets, reporting, renewal and cancellation. We cannot guarantee that third party platforms will remain available or unchanged. Emergency work outside a plan may require a separate estimate and approval."
    ]
  ],
  [
    "9. Cancellation and refunds",
    [
      "Cancellation, cooling off rights where applicable, milestone settlement, refund eligibility, decision times and refund method are explained in our cancellation and refund policies and your agreement. Contact us promptly if you want to cancel or believe a deliverable is missing or defective."
    ]
  ],
  [
    "10. Confidentiality and personal data",
    [
      "Each party should protect confidential information received from the other and use it only for the project, subject to legal duties. Personal information is handled under our privacy policy and any data processing terms in the project agreement."
    ]
  ],
  [
    "11. Warranties, results and liability",
    [
      "We will provide services with reasonable care and skill and will correct defects within the agreed scope as described in the delivery policy. We do not guarantee search rankings, traffic, sales, funding, merchant or platform approval, or decisions by banks, payment providers, search engines or other third parties. Nothing in these terms excludes liability that cannot lawfully be excluded. Subject to that, and unless a signed agreement states otherwise, our total liability arising from a project is limited to the fees paid to us for the affected service in the 12 months before the claim, and neither party is liable for indirect or consequential loss that was not reasonably foreseeable."
    ]
  ],
  [
    "12. Suspension, termination and force majeure",
    [
      "Either party may terminate as stated in the agreement or cancellation policy. We may suspend or terminate if an undisputed amount remains materially overdue after notice, required cooperation is not provided, or continuing would be unlawful, unsafe or abusive. Neither party is responsible for delay caused by events beyond reasonable control, but the affected party should notify the other and take reasonable steps to reduce the effect."
    ]
  ],
  [
    "13. Complaints and contact",
    [
      "For a complaint, use our complaint form at coretechsolution.site/complaint with your name, company, invoice or project reference and a clear description of the issue. We aim to acknowledge complaints within 2 business days and explain the next step. Our address is 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom and our telephone and WhatsApp number is +44 7828 704078."
    ]
  ],
  [
    "14. Governing law and statutory rights",
    [
      "Unless a signed agreement states otherwise, these terms are governed by the laws of England and Wales and disputes are subject to the courts of England and Wales. Nothing in these terms removes statutory rights that apply to you."
    ]
  ]
];

export default function Page() {
  return <PolicyPage title="Terms of service" intro="These terms explain how CoreTechSolution Ltd sells and delivers digital services. Your written proposal or signed agreement confirms the exact scope, price and schedule for your project." sections={sections} />;
}
