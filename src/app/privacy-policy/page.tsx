import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "Privacy policy of CoreTechSolution Ltd: how we collect, use, share, retain and protect personal information, and how to exercise your privacy rights.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", locale: "en_GB", url: "/privacy-policy", siteName: "CoreTechSolution Ltd",
    title: "Privacy policy | CoreTechSolution Ltd",
    description: "How CoreTechSolution Ltd collects, uses, shares, retains and protects personal information, and how to exercise privacy rights.",
  },
  twitter: { card: "summary", title: "Privacy policy | CoreTechSolution Ltd", description: "How CoreTechSolution Ltd handles personal information and privacy rights." },
};

const sections: [string, string[]][] = [
  [
    "1. Who is responsible",
    [
      "CORETECH SOLUTIONS LTD (company number 17242506) operates coretechsolution.site and provides website development, custom software, AI and business automation, maintenance and support. For privacy questions or rights requests, use our contact form or write to 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom. You may also call or WhatsApp +44 7828 704078, or email support@coretechsolution.site."
    ]
  ],
  [
    "2. Information we collect",
    [
      "We may collect your name, company, job title, email address, telephone number, billing address, project requirements, messages, meeting notes, support requests, invoice and payment status, and records of proposals and agreements. Website systems may collect IP address, device and browser information, pages visited, referring page, approximate location and security or error logs. If you are a client, we may process personal information contained in systems or data you ask us to build, migrate, automate or support."
    ]
  ],
  [
    "3. Payment information",
    [
      "Payments may be processed by banks and payment providers such as Stripe, PayPal or Tide, depending on the payment method offered on your invoice. Card and bank credentials are entered with the payment provider or your bank. We do not ask you to send full payment card details, passwords or one time codes through our website form or ordinary email, and we do not store full card numbers on this website. We receive limited payment information such as payer name, amount, currency, date, status and transaction reference for accounting and support."
    ]
  ],
  [
    "4. Why we use information and legal bases",
    [
      "We use information to reply to enquiries, assess and prepare proposals, enter and perform contracts, deliver and support services, issue invoices, take and reconcile payments, prevent fraud, secure systems, keep accounting and tax records, handle complaints and disputes, and improve our website and services. Depending on the context, our legal basis is contract, steps taken before a contract, legitimate interests, legal obligation or consent. Where we rely on consent, you may withdraw it for future processing."
    ]
  ],
  [
    "5. Client project data",
    [
      "Where we process personal information only on a client's documented instructions, the client is normally the controller and we act as processor. The project agreement or data processing terms should state the subject matter, duration, nature and purpose of processing, types of personal information, confidentiality, security, sub processors, assistance with rights requests, and return or deletion at the end of the service. Clients are responsible for having a lawful basis and required notices for data they supply."
    ]
  ],
  [
    "6. Sharing information",
    [
      "We share information only where needed with hosting, domain, email, analytics, accounting, customer support, software, automation and payment providers, professional advisers, banks, and authorities where required by law. Providers are expected to protect information and use it only for the service they provide. We do not sell personal information. We do not share enquiry details with unrelated brands for their own marketing."
    ]
  ],
  [
    "7. International transfers",
    [
      "Some providers may process information outside the United Kingdom or European Economic Area. Where a transfer is restricted, we use an appropriate safeguard such as an adequacy decision, approved contractual clauses or another lawful transfer mechanism, together with reasonable technical and organisational measures."
    ]
  ],
  [
    "8. Retention",
    [
      "We keep enquiry records normally for up to 24 months after the last meaningful contact, client contracts, invoices and accounting records for at least 6 years after the relevant financial year or longer where law requires, support records normally for up to 3 years after closure, security logs normally for up to 12 months, and analytics data according to the analytics setting, normally no longer than 14 months. Project working data is returned or deleted as stated in the agreement. We may keep a minimal suppression or dispute record where needed to respect your choices or defend a claim."
    ]
  ],
  [
    "9. Security",
    [
      "We use reasonable measures appropriate to the service, including access control, least privilege, strong authentication where available, software updates, backups, encrypted transport and careful handling of credentials. No system is completely secure. Tell us promptly through our contact form or WhatsApp if you suspect unauthorised access to project data or a message claiming to be from us."
    ]
  ],
  [
    "10. Your rights",
    [
      "Depending on applicable law, you may ask for access, correction, deletion, restriction, portability or objection, and you may withdraw consent where consent is the basis. Use our contact form with enough detail to identify the relevant records. We may verify your identity before acting. We aim to respond within 1 month, or explain if a lawful extension applies. You may complain to the United Kingdom Information Commissioner's Office, but please contact us first so we can try to resolve the issue."
    ]
  ],
  [
    "11. Marketing and cookies",
    [
      "We send marketing only where we have a lawful basis and will provide an opt out where required. Cookies and analytics are explained in our cookie policy. We do not knowingly collect personal information directly from children through this business website."
    ]
  ],
  [
    "12. Changes",
    [
      "We may update this policy when our services, providers or legal duties change. The date at the top shows the latest version. Material changes affecting an active client will be communicated where appropriate."
    ]
  ]
];

export default function Page() {
  return <PolicyPage title="Privacy policy" intro="This policy explains how CoreTechSolution Ltd handles personal information from website visitors, enquiries, clients, suppliers and support contacts." sections={sections} />;
}
