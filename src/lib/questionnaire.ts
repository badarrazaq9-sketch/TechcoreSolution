// Shared project questionnaire definition: the form renders these
// questions and the API route validates answers against the same list,
// so a service can never submit answers to another service's questions.

export interface QuestionnaireQuestion {
  id: string;
  label: string;
  kind: "text" | "textarea" | "select";
  options?: string[];
  placeholder?: string;
  required?: boolean;
}

export interface QuestionnaireService {
  slug: string;
  label: string;
  questions: QuestionnaireQuestion[];
}

export const questionnaireBrands = ["DezignLoop", "TechCore Studio", "Not sure"] as const;

export const hearAboutOptions = [
  "Google search",
  "ChatGPT or AI search",
  "Facebook",
  "LinkedIn",
  "Referral",
  "Other",
] as const;

const currentWebsite: QuestionnaireQuestion = {
  id: "currentWebsite",
  label: "Current website or online profile (if any)",
  kind: "text",
  placeholder: "https://yourwebsite.com",
};

const references: QuestionnaireQuestion = {
  id: "references",
  label: "Reference examples you like (links or names)",
  kind: "textarea",
  placeholder: "Websites, stores, apps or brands whose style or features you like, and what you like about them.",
};

const goal: QuestionnaireQuestion = {
  id: "goal",
  label: "Main goal of this project",
  kind: "textarea",
  placeholder: "What should this achieve for your business?",
  required: true,
};

export const questionnaireServices: QuestionnaireService[] = [
  {
    slug: "website",
    label: "Website",
    questions: [
      {
        id: "websiteType",
        label: "What kind of website do you need?",
        kind: "select",
        options: ["New business website", "Redesign of existing website", "Landing page", "Portfolio or brochure site", "Booking or enquiry website", "Other"],
        required: true,
      },
      {
        id: "pagesFeatures",
        label: "Pages and features you need",
        kind: "textarea",
        placeholder: "For example: home, services, about, contact form, booking, blog, live chat.",
        required: true,
      },
      currentWebsite,
      references,
      goal,
      {
        id: "contentReady",
        label: "Do you already have text, logo and photos?",
        kind: "select",
        options: ["Yes, everything is ready", "Some of it", "No, I need help with content", "Not sure"],
      },
    ],
  },
  {
    slug: "ecommerce",
    label: "E-commerce",
    questions: [
      {
        id: "products",
        label: "What will you sell, and roughly how many products?",
        kind: "textarea",
        placeholder: "Product type, number of products, and whether prices or variants are needed.",
        required: true,
      },
      {
        id: "platform",
        label: "Do you already sell online?",
        kind: "select",
        options: ["No, this is my first store", "Yes, on Shopify", "Yes, on WooCommerce or WordPress", "Yes, on another platform", "I sell through social media or marketplaces"],
        required: true,
      },
      currentWebsite,
      {
        id: "paymentsShipping",
        label: "Payments and shipping needs",
        kind: "textarea",
        placeholder: "Card payments, PayPal, delivery areas, shipping rules, returns, discount codes.",
      },
      references,
      goal,
    ],
  },
  {
    slug: "custom-software",
    label: "Custom Software",
    questions: [
      {
        id: "softwareType",
        label: "What should the software do?",
        kind: "textarea",
        placeholder: "Describe the main job: dashboard, portal, booking system, internal tool, mobile app, or something else.",
        required: true,
      },
      {
        id: "usersRoles",
        label: "Who will use it, and what roles are needed?",
        kind: "textarea",
        placeholder: "For example: admin, staff and customers, each with different access.",
      },
      {
        id: "currentProcess",
        label: "How do you handle this today?",
        kind: "textarea",
        placeholder: "Spreadsheets, email, another tool, or a manual process. What is painful about it?",
      },
      {
        id: "integrations",
        label: "Tools it must connect with",
        kind: "text",
        placeholder: "Payment provider, CRM, accounting, email, calendar, or none.",
      },
      references,
      goal,
    ],
  },
  {
    slug: "ai-chatbot-automation",
    label: "AI Chatbot / Automation",
    questions: [
      {
        id: "automationNeed",
        label: "What should the chatbot or automation handle?",
        kind: "textarea",
        placeholder: "Answering enquiries, booking, lead capture, document handling, follow-ups, reporting, or another repetitive task.",
        required: true,
      },
      {
        id: "channels",
        label: "Where should it work?",
        kind: "select",
        options: ["On my website", "WhatsApp", "Facebook or Instagram messages", "Email", "Internal team tool", "More than one channel"],
        required: true,
      },
      currentWebsite,
      {
        id: "knowledgeSource",
        label: "What information should it answer from?",
        kind: "textarea",
        placeholder: "Your website, price list, FAQs, documents, or a product catalogue.",
      },
      {
        id: "humanHandover",
        label: "When should a human take over?",
        kind: "text",
        placeholder: "For example: complaints, pricing questions, or when the visitor asks for a person.",
      },
      goal,
    ],
  },
  {
    slug: "aeo",
    label: "AEO (AI Search Visibility)",
    questions: [
      currentWebsite,
      {
        id: "targetSearches",
        label: "What should customers find you for?",
        kind: "textarea",
        placeholder: "Services, locations and questions your customers ask Google or AI assistants.",
        required: true,
      },
      {
        id: "currentVisibility",
        label: "How do customers find you today?",
        kind: "select",
        options: ["Mostly Google search", "Mostly social media", "Mostly referrals", "AI search or ChatGPT mentions", "Hardly anyone finds us online", "Not sure"],
      },
      references,
      goal,
    ],
  },
  {
    slug: "seo",
    label: "SEO",
    questions: [
      currentWebsite,
      {
        id: "targetKeywords",
        label: "Services and locations you want to rank for",
        kind: "textarea",
        placeholder: "For example: web design in London, or your main services and target area.",
        required: true,
      },
      {
        id: "seoHistory",
        label: "Have you done SEO before?",
        kind: "select",
        options: ["No, starting from zero", "Yes, in-house", "Yes, with another agency or freelancer", "Not sure what was done"],
      },
      {
        id: "competitors",
        label: "Main competitors online",
        kind: "textarea",
        placeholder: "Names or website links of businesses your customers compare you with.",
      },
      goal,
    ],
  },
  {
    slug: "logo-branding",
    label: "Logo / Branding",
    questions: [
      {
        id: "brandingNeed",
        label: "What do you need?",
        kind: "select",
        options: ["New logo only", "Logo plus brand colours and fonts", "Full brand identity", "Refresh of an existing logo", "Social media branding pack", "Other"],
        required: true,
      },
      {
        id: "businessStyle",
        label: "Your business and the style you want",
        kind: "textarea",
        placeholder: "What your business does, who it serves, and whether the look should feel premium, friendly, bold, minimal, and so on.",
        required: true,
      },
      currentWebsite,
      references,
      {
        id: "usage",
        label: "Where will the branding be used?",
        kind: "text",
        placeholder: "Website, social media, packaging, signage, invoices, or elsewhere.",
      },
    ],
  },
  {
    slug: "support-maintenance",
    label: "Support / Maintenance",
    questions: [
      currentWebsite,
      {
        id: "platform",
        label: "What is your website or software built on?",
        kind: "select",
        options: ["WordPress or WooCommerce", "Shopify", "Custom built website or app", "Another platform", "Not sure"],
        required: true,
      },
      {
        id: "supportNeeds",
        label: "What help do you need?",
        kind: "textarea",
        placeholder: "Updates, backups, security checks, small changes, fixing errors, speed, or ongoing improvements.",
        required: true,
      },
      {
        id: "currentProblems",
        label: "Any current problems?",
        kind: "textarea",
        placeholder: "Errors, slow pages, broken forms, security warnings, or anything not working.",
      },
      goal,
    ],
  },
  {
    slug: "something-else",
    label: "Something Else",
    questions: [
      {
        id: "need",
        label: "What do you need help with?",
        kind: "textarea",
        placeholder: "Describe the project or problem in your own words.",
        required: true,
      },
      currentWebsite,
      references,
      goal,
      {
        id: "anythingElse",
        label: "Anything else we should know?",
        kind: "textarea",
        placeholder: "Deadlines, existing tools, team size, or constraints.",
      },
    ],
  },
];

export function findQuestionnaireService(slug: string): QuestionnaireService | undefined {
  return questionnaireServices.find((service) => service.slug === slug);
}

// Friendly aliases so links like /questionnaire?service=chatbot or
// ?service=logo preselect the right service.
const serviceAliases: Record<string, string> = {
  web: "website",
  "web-development": "website",
  shop: "ecommerce",
  store: "ecommerce",
  "e-commerce": "ecommerce",
  software: "custom-software",
  app: "custom-software",
  ai: "ai-chatbot-automation",
  chatbot: "ai-chatbot-automation",
  automation: "ai-chatbot-automation",
  "ai-chatbot": "ai-chatbot-automation",
  logo: "logo-branding",
  branding: "logo-branding",
  support: "support-maintenance",
  maintenance: "support-maintenance",
  other: "something-else",
};

export function resolveQuestionnaireServiceSlug(value: string | undefined): string {
  const slug = (value || "").trim().toLowerCase();
  if (findQuestionnaireService(slug)) return slug;
  return serviceAliases[slug] || questionnaireServices[0].slug;
}
