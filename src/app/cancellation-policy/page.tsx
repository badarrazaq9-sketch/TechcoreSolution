import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "Cancellation policy",
  description: "How to cancel CoreTechSolution Ltd digital services before or during a project, what happens to paid milestones and support plans.",
  alternates: { canonical: "/cancellation-policy" },
};

const sections: [string, string[]][] = [
  [
    "1. Services covered",
    [
      "This policy covers digital services supplied by CoreTechSolution Ltd, including discovery, website development, custom software, AI and business automation, maintenance and support. The written proposal or agreement for your service states the scope, start date, milestones, price and any minimum term. If that agreement gives a different cancellation right, the agreement applies."
    ]
  ],
  [
    "2. How to cancel",
    [
      "Use our contact form at coretechsolution.site/contact for a cancellation request. Include your name, company, project name, invoice or agreement reference, the service or milestone you want to cancel and the date from which you want cancellation to apply. You may call +44 7828 704078, or email support@coretechsolution.site to alert us, but cancellation must be confirmed in writing so both parties have a record. Our address is 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom."
    ]
  ],
  [
    "3. When cancellation takes effect",
    [
      "We aim to acknowledge cancellation within 2 business days. Cancellation takes effect on the date stated in our written acknowledgement, or an earlier date we agree in writing. After acknowledgement, we will stop further chargeable work except work reasonably needed to secure systems, preserve data or hand over paid for deliverables."
    ]
  ],
  [
    "4. Cancelling before work starts",
    [
      "You may cancel before the agreed start date and before chargeable work begins. Amounts paid for the cancelled work will be refunded under the refund policy, except clearly identified third party costs already incurred for you and not recoverable."
    ]
  ],
  [
    "5. Cancelling during a project",
    [
      "Completed and accepted milestones remain payable. A future milestone that has not started will be cancelled and any amount prepaid specifically for it will be assessed for refund. For a partly completed milestone, we will provide an itemised summary of work performed, deliverables ready for handover, agreed costs incurred and any refund or balance due. We will not continue charging for cancelled future work."
    ]
  ],
  [
    "6. Consumer cooling off rights",
    [
      "If you are a consumer buying at a distance, you may have a statutory 14 day cancellation right for services, subject to the rules that apply to your contract. If you expressly ask us to start during that period, you may have to pay a proportionate amount for work supplied before cancellation, and the right may end once the service has been fully performed with your express consent and acknowledgement where the law allows. We will explain the position in the proposal or order confirmation where this applies. Business customers should rely on the cancellation terms in their agreement."
    ]
  ],
  [
    "7. Support and maintenance plans",
    [
      "Unless your plan states a minimum term, you may cancel a monthly support plan so that it does not renew for the next billing period. Support remains available until the end of the paid period unless we agree otherwise. Unused prepaid support is handled under the refund policy. We may require reasonable notice before a renewal date that is stated in the plan."
    ]
  ],
  [
    "8. Pausing instead of cancelling",
    [
      "If content, access, budget approval or another dependency is delayed, ask us about pausing or rescheduling. A pause must be agreed in writing and may affect the delivery date, reserved capacity and price if the scope or third party costs change. Silence does not pause a project or payment obligation."
    ]
  ],
  [
    "9. If we cancel or cannot deliver",
    [
      "If we cannot deliver an agreed service, we will tell you promptly, explain the reason and options, hand over paid for work that can reasonably be transferred, and refund amounts paid for undelivered work under the refund policy. We may cancel or suspend a service if payment is materially overdue, required access or information is not supplied after reasonable notice, or continuing would be unlawful or unsafe. We will explain the reason and any amount due or refundable."
    ]
  ],
  [
    "10. Handover, data and access",
    [
      "After cancellation, we will make paid for deliverables that are ready for transfer available by a secure digital route, subject to the agreement and payment for those deliverables. Please download and check handover files promptly. We may remove project access and delete working copies after the retention period in our privacy policy or agreement, except records we must keep for tax, accounting, security or dispute purposes."
    ]
  ],
  [
    "11. Refund timing",
    [
      "Any refund due after cancellation is assessed and paid under the refund policy. We aim to decide within 10 business days after receiving the information needed and to initiate an approved refund within 10 business days of approval, to the original payment method where possible."
    ]
  ]
];

export default function Page() {
  return <PolicyPage title="Cancellation policy" intro="This policy explains how to cancel a website, software, automation or support service, when cancellation takes effect and how any balance or refund is calculated." sections={sections} />;
}
