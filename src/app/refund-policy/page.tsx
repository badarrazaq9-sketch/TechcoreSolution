import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "When CoreTechSolution Ltd refunds digital services, how to request a refund, decision times and how approved refunds are paid.",
  alternates: { canonical: "/refund-policy" },
};

const sections: [string, string[]][] = [
  [
    "1. What we sell",
    [
      "CORETECH SOLUTIONS LTD (company number 17242506) provides website development, custom software, AI and business automation, maintenance and support. Services are scoped and priced in a written proposal or agreement before payment is requested. Delivery is digital, for example a live website, software release, automation workflow, documentation, report or support activity. There are no physical goods to return."
    ]
  ],
  [
    "2. Refund before work starts",
    [
      "If you cancel in writing before the agreed start date and before chargeable work has begun, we will refund the amount paid for the cancelled service in full, except for third party costs that were clearly identified in advance, already incurred for you and cannot be recovered. Examples include a domain, licence, paid API credit or stock asset bought specifically for your project."
    ]
  ],
  [
    "3. Refund after work has started",
    [
      "Once work has started, a refund is assessed against the written scope, time and deliverables completed, milestones accepted, and costs already incurred. We will refund amounts paid for future work that has not started and is cancelled under our cancellation policy. Work already performed and deliverables already supplied or accepted are normally not refundable merely because your priorities, budget or internal approval have changed."
    ]
  ],
  [
    "4. Milestones and deposits",
    [
      "A deposit reserves delivery capacity and may pay for discovery, planning, design, development or other work stated in the proposal. If a project is divided into milestones, each completed and accepted milestone is payable. If you cancel a later milestone before it starts, the amount paid specifically for that unstarted milestone will be refunded subject to section 2. If a milestone is partly complete, we will itemise the work done and refund any prepaid balance above the value of work performed and agreed unrecoverable costs."
    ]
  ],
  [
    "5. Non-delivery, defects and material mismatch",
    [
      "Contact us promptly if an agreed deliverable is missing, materially defective or materially different from the written acceptance criteria. We will first investigate and, where reasonably possible, correct or re-deliver the affected work within an agreed time. If we cannot provide the paid service, or correction is not reasonably possible, we will offer a proportionate price reduction, credit or refund for the affected undelivered or defective part. A refund is not normally due for a minor issue that we can correct, a feature outside the agreed scope, or a result that was never guaranteed, such as search ranking, sales, funding or approval by a third party platform."
    ]
  ],
  [
    "6. Support and maintenance plans",
    [
      "Unused prepaid support time or a wholly unused prepaid support period may be refunded or credited in line with the plan terms. Monitoring, updates, fixes, meetings, advice and other support already provided are not refundable. Cancelling a monthly plan stops the next renewal; it does not automatically refund a period already used."
    ]
  ],
  [
    "7. Duplicate, incorrect or unauthorised payments",
    [
      "Tell us immediately if you believe you were charged twice, charged the wrong amount or did not authorise a payment. We will check our invoice and payment records and refund a verified duplicate or incorrect charge. For suspected fraud, also contact your bank or payment provider promptly. Nothing in this policy limits any chargeback, payment dispute or statutory right you may have."
    ]
  ],
  [
    "8. How to request a refund",
    [
      "Use our contact form with the subject Refund request, your full name and company, invoice number, payment date, amount and currency, the service purchased, and the reason for the request. Attach or describe evidence of non-delivery or the defect where relevant. You may also call or WhatsApp +44 7828 704078, or email support@coretechsolution.site, but we may ask you to confirm the details in writing so there is a clear record. Our address is 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom."
    ]
  ],
  [
    "9. Assessment and decision time",
    [
      "We aim to acknowledge a refund request within 2 business days. We aim to decide within 10 business days after receiving the invoice details and information reasonably needed to assess the request. If the matter is complex, we will explain what is outstanding and give an updated date. Business days are Monday to Friday excluding United Kingdom public holidays."
    ]
  ],
  [
    "10. How and when an approved refund is paid",
    [
      "An approved refund is returned to the original payment method wherever the payment provider allows it, for example the original card, PayPal account or bank account. We do not normally refund to a different person or account, because this protects against fraud. We will initiate an approved refund within 10 business days of approval and send confirmation. Your bank, card issuer or PayPal may then take a further 5 to 10 business days to show the funds, and that posting time is outside our control."
    ]
  ],
  [
    "11. Currency, taxes and fees",
    [
      "Refunds are made in the currency of the original payment where possible. Exchange rate differences charged by your bank or payment provider are outside our control. Any tax adjustment will be shown on a credit note or revised invoice where required. We do not deduct an administration fee from a refund that is due because we failed to deliver."
    ]
  ],
  [
    "12. Complaints and statutory rights",
    [
      "If you disagree with a refund decision, reply to the decision email and ask for a review, explaining which part of the agreement or delivery record you believe we assessed incorrectly. Nothing in this policy removes rights you may have under applicable consumer, business or payment law. If a signed agreement gives you stronger refund rights, that agreement applies."
    ]
  ]
];

export default function Page() {
  return <PolicyPage title="Refund policy" intro="CoreTechSolution Ltd sells digital services, not physical goods. This policy explains when a refund is available, how we assess a request, how long it takes and how an approved refund is returned." sections={sections} />;
}
