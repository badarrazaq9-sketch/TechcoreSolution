export const site = {
  name: "CoreTechSolution",
  legalName: "CORETECH SOLUTIONS LTD",
  companyNumber: "17242506",
  url: "https://www.coretechsolution.site",
  whatsappHref: "https://wa.me/447828704078",
  phoneDisplay: "+44 7828 704078",
  phoneHref: "tel:+447828704078",
  supportEmail: "support@coretechsolution.site",
  supportEmailHref: "mailto:support@coretechsolution.site",
  address: {
    street: "82a James Carter Road",
    locality: "Mildenhall",
    region: "Suffolk",
    postcode: "IP28 7DE",
    country: "United Kingdom",
    countryCode: "GB",
  },
  description:
    "CoreTechSolution Ltd is a trading name of CORETECH SOLUTIONS LTD. We plan, build and support practical websites, custom software and business automation with clear scope, written milestones and support after launch.",
};

export const services = [
  {
    slug: "web-development",
    title: "Web development",
    summary: "Business websites and web applications built around clear goals, content and measurable enquiries.",
    deliverables: ["Discovery and sitemap", "Responsive design and build", "Content management where agreed", "Analytics and Search Console setup", "Launch checks and handover"],
  },
  {
    slug: "custom-software",
    title: "Custom software",
    summary: "Internal tools, dashboards and customer portals that replace manual work and disconnected spreadsheets.",
    deliverables: ["Requirements and workflow mapping", "Prototype of the core journey", "Secure user roles and data model", "Testing against agreed acceptance criteria", "Training notes and support options"],
  },
  {
    slug: "ai-automation",
    title: "AI and business automation",
    summary: "Practical automation for enquiries, documents, reporting and repetitive operations, with human review where it matters.",
    deliverables: ["Opportunity and risk review", "Workflow design", "Integration with agreed tools", "Guardrails, logging and fallback routes", "Team guidance after launch"],
  },
  {
    slug: "maintenance-support",
    title: "Maintenance and support",
    summary: "Ongoing updates, monitoring, small improvements and technical help for websites and software we support.",
    deliverables: ["Update and backup checks", "Uptime and error monitoring", "Small content and feature changes", "Security and performance reviews", "Clear monthly activity summary"],
  },
];

export const processSteps = [
  ["01", "Understand", "We confirm the business goal, users, must-have features, budget range and deadline before quoting."],
  ["02", "Scope in writing", "You receive a written proposal with deliverables, exclusions, milestones, payment schedule and acceptance criteria."],
  ["03", "Build in stages", "Work is delivered in reviewable stages so decisions and changes are visible early."],
  ["04", "Test and launch", "We test agreed journeys, content, forms, analytics and performance before go-live."],
  ["05", "Support", "After launch, support and improvements are handled under the agreed plan or a new written quote."],
];

// Indicative ranges exactly as published on /pricing (existing prices only).
export const pricingRanges = [
  { service: "Discovery and scoping", price: "£250 – £750 fixed fee", structure: "Payable in advance; credited against a larger project where stated in the proposal", href: "" },
  { service: "Business website", price: "£1,500 – £5,000", structure: "30% deposit to start, 40% at agreed mid milestone, 30% on launch", href: "/services/web-development" },
  { service: "E-commerce website", price: "£3,000 – £8,000", structure: "30% deposit, milestone payments, balance on launch", href: "/services/web-development" },
  { service: "Custom software / web application", price: "£5,000 – £25,000+ by stage", structure: "Stage-by-stage fixed prices, each stage invoiced before it begins", href: "/services/custom-software" },
  { service: "AI and business automation", price: "£1,500 – £10,000", structure: "30% deposit, balance on tested delivery", href: "/services/ai-automation" },
  { service: "SEO", price: "£500 – £1,500 per month", structure: "Monthly in advance, no long lock-in; cancel with written notice", href: "" },
  { service: "Maintenance and support", price: "£99 – £499 per month", structure: "Monthly in advance; cancel with written notice", href: "/services/maintenance-support" },
];
