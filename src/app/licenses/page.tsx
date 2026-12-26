import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "Licenses",
  description: "Licensing information for CoreTechSolution Ltd: company registration, ownership of website content and software, and third party components.",
  alternates: { canonical: "/licenses" },
};

const sections: [string, string[]][] = [
  [
    "Company registration",
    [
      "CoreTechSolution Ltd is a trading name of CORETECH SOLUTIONS LTD, a company registered in England and Wales with company number 17242506. Our registered office is 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom. DezignLoop and TechCore Studio are brands of CORETECH SOLUTIONS LTD.",
    ],
  ],
  [
    "Ownership of this website",
    [
      "The content, design and code of this website belong to CORETECH SOLUTIONS LTD unless stated otherwise. You may not copy, redistribute or reuse them commercially without our written permission.",
    ],
  ],
  [
    "Client work and software",
    [
      "Ownership and licence terms for client websites and software are set out in each written proposal and agreement. Where a project includes third party software, fonts, images or libraries, those components remain under their own licences and we identify any material third party terms that affect your use.",
    ],
  ],
  [
    "Open source components",
    [
      "Parts of our websites are built with open source software, which remains licensed under its respective open source licences. Nothing on this page limits rights granted under those licences.",
    ],
  ],
];

export default function Page() {
  return <PolicyPage title="Licenses" intro="Company registration, ownership of this website and client work, and how third party and open source components are licensed." sections={sections} />;
}
