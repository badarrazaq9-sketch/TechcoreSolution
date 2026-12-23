import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "Service delivery policy",
  description: "How CoreTechSolution Ltd delivers digital services, typical timelines, milestones, review, acceptance and support after launch.",
  alternates: { canonical: "/delivery-policy" },
};

const sections: [string, string[]][] = [
  [
    "1. Digital delivery only",
    [
      "We provide website development, custom software, AI and business automation, maintenance and support. Delivery is digital and may include a live website, staging link, software release, automation workflow, source code or repository access where agreed, documentation, training notes, analytics setup, a written report or completed support activity. We do not ship physical goods, so there are no postage charges or physical returns."
    ]
  ],
  [
    "2. Order and kickoff process",
    [
      "First we discuss the outcome, users, must have features, constraints, budget range and deadline. We then provide a written proposal stating deliverables, exclusions, assumptions, price, currency, taxes, payment schedule, milestones, target dates and acceptance criteria. Work starts after the proposal is accepted and any agreed deposit or first milestone is paid. We will confirm the kickoff date, project contact and information or access needed from you."
    ]
  ],
  [
    "3. Typical planning timelines",
    [
      "The binding delivery date or milestone dates are those in your written proposal, because scope and dependencies differ. As planning guidance only, a focused business website commonly takes 2 to 6 weeks from kickoff and receipt of required content, an automation or integration commonly takes 1 to 4 weeks once access and test data are available, and custom software commonly takes 4 to 12 weeks or longer for larger systems. Discovery and scoping dates are confirmed in the proposal. Support plans start on the date stated in the plan confirmation. These ranges are not a guarantee and do not replace the agreed schedule."
    ]
  ],
  [
    "4. Milestones and progress updates",
    [
      "Larger projects are delivered in reviewable milestones. Each milestone states what will be delivered and how it will be tested or accepted. We will update you at agreed checkpoints and tell you promptly if a dependency, technical issue or requested change may affect cost or timing. Changed or additional work is estimated and approved in writing before we proceed."
    ]
  ],
  [
    "5. Your responsibilities",
    [
      "You are responsible for timely and accurate content, brand assets, product or service information, feedback, approvals, test data and access to systems you control. You must have the right to supply materials and data you provide. If these items are delayed or change materially, delivery dates may move. We will explain the schedule effect and agree a revised date where needed."
    ]
  ],
  [
    "6. Review and acceptance",
    [
      "Please review each milestone against the written acceptance criteria and tell us about missing items or defects. Unless your agreement states another period, please provide consolidated feedback within 7 calendar days of delivery for review. We will correct defects that fall within the agreed scope. New features, changed requirements and third party changes are handled as change requests. Final acceptance, launch approval and any payment linked to acceptance are confirmed in writing."
    ]
  ],
  [
    "7. Launch and handover",
    [
      "Before launch, we check the agreed user journeys, forms, key content and basic analytics or Search Console setup where included. Handover may include administrator access, operating notes, documentation and training agreed in the proposal. Passwords and secrets should be transferred through a secure method, never ordinary email where a safer route is available. Ownership and licence rights transfer as stated in the agreement, normally after payment for the relevant deliverable."
    ]
  ],
  [
    "8. Delays outside our control",
    [
      "Hosting, domain, payment, software, API and other third party outages or approval delays can affect delivery. We will tell you what has happened, what we are doing, the options and the likely schedule effect. If we cannot deliver an agreed service, the cancellation and refund policies apply."
    ]
  ],
  [
    "9. Defect support after delivery",
    [
      "Unless your agreement states a longer period, report defects in the delivered scope within 30 calendar days after final delivery or launch. Use our contact form with the project or invoice reference, page or workflow, steps to reproduce the issue, expected result, actual result and screenshots where safe. We will investigate and correct a defect that is within the agreed scope. Ongoing changes, monitoring and support after that period require a support plan or new written quote."
    ]
  ],
  [
    "10. Support contact and response targets",
    [
      "For delivery or support questions, use our contact form or call or WhatsApp +44 7828 704078, or email support@coretechsolution.site. Our address is 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom. We aim to acknowledge support and billing messages within 2 business days, Monday to Friday excluding United Kingdom public holidays. Resolution time depends on severity, access and third party systems, and any service level in your signed support plan applies."
    ]
  ],
  [
    "11. Cancellation and refunds",
    [
      "If delivery is delayed, cancelled or materially different from the agreement, contact us promptly. Cancellation rights and refund assessment, decision times and payment method are explained in our cancellation and refund policies."
    ]
  ]
];

export default function Page() {
  return <PolicyPage title="Service delivery policy" intro="CoreTechSolution Ltd delivers digital services online. This policy explains the delivery process, typical planning timelines, what you receive, how acceptance works and how to get support." sections={sections} />;
}
