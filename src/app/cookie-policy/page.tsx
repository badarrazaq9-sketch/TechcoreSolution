import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "What cookies and similar technologies CoreTechSolution Ltd uses, why they are used and how visitors can control them.",
  alternates: { canonical: "/cookie-policy" },
};

const sections: [string, string[]][] = [
  [
    "1. What cookies are",
    [
      "Cookies are small files stored by your browser. Similar technologies include local storage, pixels and device identifiers. They can keep a site secure and functional, remember choices, measure visits or support marketing."
    ]
  ],
  [
    "2. Essential cookies",
    [
      "Essential cookies may be used for security, form protection, load balancing, preferences and basic operation. These are needed for the website or a feature you request to work and normally last for the session or a short period. Blocking them may stop forms or security features working correctly."
    ]
  ],
  [
    "3. Analytics cookies",
    [
      "If analytics is enabled for this website, it should use a separate CoreTechSolution analytics property and measure visits, pages, enquiries and performance in aggregate. Analytics cookies are not essential. Where consent is required, they should be used only after consent and may last up to 13 months depending on the tool setting. We do not use analytics data to sell personal information."
    ]
  ],
  [
    "4. Marketing cookies",
    [
      "We do not currently use advertising or cross site marketing cookies on this website. If that changes, we will update this policy and obtain consent where required before using them."
    ]
  ],
  [
    "5. Third party content",
    [
      "Pages may link to or embed third party services such as payment, video, maps, fonts or social platforms. Those providers may set their own cookies under their own policies when you interact with them. Payment pages operated by Stripe, PayPal, a bank or another provider are controlled by that provider."
    ]
  ],
  [
    "6. Your choices",
    [
      "You can block or delete cookies in your browser settings and, where a consent tool is shown, change your choice there. Clearing cookies may remove preferences and sign in sessions. Browser help pages explain how to manage cookies for each browser and device."
    ]
  ],
  [
    "7. Contact and updates",
    [
      "Questions about cookies can be sent through our contact form or WhatsApp on +44 7828 704078, or email support@coretechsolution.site. Our address is 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom and our telephone and WhatsApp number is +44 7828 704078. We may update this policy when tools or legal requirements change. The date at the top shows the latest version."
    ]
  ]
];

export default function Page() {
  return <PolicyPage title="Cookie policy" intro="This policy explains cookies and similar technologies that may be used on coretechsolution.site." sections={sections} />;
}
