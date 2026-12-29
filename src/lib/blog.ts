// BLOG RULE: A new blog post is ONLY a new entry in blogPosts below (article
// content + hero image URL on the Pexels CDN, credits in
// public/blog-images/CREDITS.md). Never add a navbar/header or
// footer to a blog page: the global layout (src/app/layout.tsx) already wraps
// every page with exactly one Header, SupportBar and Footer, so the blog
// automatically looks like the rest of the website. The /blog index, sitemap
// and related-post cards pick up new entries automatically; add the post to
// public/llms.txt as well.

export type BlogSegment = string | { text: string; href: string };

export type BlogSection = {
  heading: string;
  paragraphs: BlogSegment[][];
  list?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  takeaways: string[];
  sections: BlogSection[];
  cta: { heading: string; text: string; href: string; label: string };
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-much-does-custom-software-cost",
    title: "How Much Does Custom Software Cost? What Actually Drives the Quote",
    description:
      "Custom software has no honest fixed price before scope. Here is what drives a quote for US and UK businesses, what to ask any developer, and how to budget without surprises.",
    category: "Custom software",
    date: "2026-12-30",
    readingTime: "5 min read",
    image: "https://images.pexels.com/photos/7688082/pexels-photo-7688082.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Two colleagues planning a software project together at a laptop",
    imageCredit: "Photo by Kindel Media on Pexels",
    takeaways: [
      "There is no honest fixed price for custom software before the scope is written down; anyone quoting one from a two-line brief is guessing.",
      "Cost is driven by users and roles, integrations, data complexity, and how much of the process is genuinely custom.",
      "A written proposal with deliverables, exclusions, milestones and acceptance criteria protects your budget more than a low headline number.",
      "Start with the smallest version that solves the real problem, then expand once it is in daily use.",
    ],
    sections: [
      {
        heading: "Why custom software never has one price",
        paragraphs: [
          [
            "If you have asked three developers what custom software costs, you probably received three very different numbers. That is not necessarily dishonesty. Custom software is priced on scope, and scope is invisible until someone maps your process: who uses the system, what data it holds, which tools it must connect to, and what happens when something goes wrong. A booking tool for one team and a multi-branch operations platform are both called custom software, but they are not the same product.",
          ],
          [
            "That is why our ",
            { text: "custom software service", href: "/services/custom-software" },
            " starts with requirements and workflow mapping before any quote. The goal of that first step is not paperwork for its own sake. It is to turn a vague idea into a written scope that can be priced fairly, built in stages, and tested against agreed acceptance criteria, so you know what you are paying for before you commit.",
          ],
        ],
      },
      {
        heading: "The five things that move a quote up or down",
        paragraphs: [
          [
            "Most quotes, ours included, are built from the same ingredients. Understanding them helps you compare proposals like for like, whether you are buying in the United States or the United Kingdom, and whether the work sits with us directly or with one of our brands, such as ",
            { text: "DezignLoop enterprise software development", href: "https://www.dezignloop.com/services/enterprise-software-development" },
            " for larger US projects.",
          ],
        ],
        list: [
          "Users and roles: one admin login is simple; separate permissions for staff, managers and customers, each seeing different data, takes real design and testing.",
          "Integrations: connecting payments, accounting, email, calendars or an existing CRM adds work for every system involved, including handling failures gracefully.",
          "Data complexity: clean, structured records are cheaper than years of spreadsheets with duplicates, missing fields and rules that live only in one person's head.",
          "Custom rules: standard workflows are faster to build than pricing logic, approval chains or reporting that only your business uses.",
          "Support and change: training notes, handover, monitoring and small improvements after launch are part of the real cost, not an optional extra.",
        ],
      },
      {
        heading: "How to budget without a nasty surprise",
        paragraphs: [
          [
            "A sensible budget starts with the problem, not the feature list. Write down the manual work the software should remove, the mistakes it should prevent, and the decision it should make easier. Then ask for the smallest first version that delivers that outcome. A focused first release costs less, launches sooner, and tells you quickly whether the idea works in daily use before you fund the extras.",
          ],
          [
            "Insist on seeing how the money is staged. Our process, described on the ",
            { text: "CoreTechSolution services page", href: "/services" },
            ", quotes in writing with deliverables, exclusions, milestones and a payment schedule, and builds in reviewable stages. You should be able to pause, question or stop at a milestone and still know exactly what you own. If a proposal cannot explain what is excluded, the low price usually excludes something you assumed was included.",
          ],
        ],
      },
      {
        heading: "Questions to ask before you sign anything",
        paragraphs: [
          [
            "Good questions protect you more than hard negotiation. Ask who owns the code and the data, where the system will be hosted, how backups and security updates are handled, and what support looks like after launch. Ask how changes are priced once building starts, because every project learns something new along the way. And ask what the developer needs from you, and by when, because delayed content, access or decisions are a common reason timelines slip.",
          ],
          [
            "If the answers are written down plainly, you are probably dealing with a serious team. If everything is verbal and the price keeps moving, slow down. You can also read our guide to ",
            { text: "choosing between a custom CRM and an off-the-shelf CRM", href: "/blog/custom-crm-vs-off-the-shelf-crm" },
            " if customer management is the system you are weighing up, since that decision follows the same cost logic.",
          ],
        ],
      },
      {
        heading: "What a fair quote from us looks like",
        paragraphs: [
          [
            "One practical tip: keep a small contingency for the discoveries every project makes once real users touch it. That is not a licence for scope creep; changes still go through written agreement. It simply means the first useful improvement does not require a fresh budget argument, and the launch date survives contact with reality.",
          ],
          [
            "We will not invent a price for your project in a blog post, because an invented number helps nobody. What we can promise is the process: understand the goal, scope it in writing, build in stages, test the agreed journeys, and support the system after launch under an agreed plan or a new written quote. CoreTechSolution is a trading name of CORETECH SOLUTIONS LTD (company number 17242506), and DezignLoop and TechCore Studio are brands of the same company, so the business behind your contract and your payments is clear from the start.",
          ],
          [
            "If you are comparing options, the fastest useful step is a short, structured brief. Our ",
            { text: "project questionnaire", href: "/questionnaire?service=custom-software" },
            " asks the questions that actually affect cost, and the ",
            { text: "contact page", href: "/contact" },
            " is there if you would rather talk it through first. Either way, you will get a scoped answer rather than a guess, and you can judge the quote against the work it really contains.",
          ],
        ],
      },
    ],
    cta: {
      heading: "Want a quote based on your real scope?",
      text: "Answer a few guided questions about your process, users and deadline, and we will reply with a scoped next step rather than a guessed price.",
      href: "/questionnaire?service=custom-software",
      label: "Start the project questionnaire",
    },
  },
  {
    slug: "custom-crm-vs-off-the-shelf-crm",
    title: "Custom CRM vs Off-the-Shelf CRM: Which One Fits Your Business?",
    description:
      "A custom CRM is not always the right answer. Compare custom and off-the-shelf CRM honestly: process fit, per-seat costs, integrations, data ownership and when each route wins.",
    category: "CRM",
    date: "2026-12-30",
    readingTime: "5 min read",
    image: "https://images.pexels.com/photos/5453901/pexels-photo-5453901.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "A business team reviewing customer information together on a computer screen",
    imageCredit: "Photo by Tima Miroshnichenko on Pexels",
    takeaways: [
      "Off-the-shelf CRM wins when your sales process is standard and speed matters more than a perfect fit.",
      "Custom CRM wins when your pipeline, fields or follow-up rules are the way your business actually competes.",
      "Compare total cost over several years, including per-seat fees, add-ons and the workarounds your team lives with.",
      "Whichever route you choose, decide who owns the data and how you would export it before you commit.",
    ],
    sections: [
      {
        heading: "Start with your process, not the product",
        paragraphs: [
          [
            "Most CRM disappointments start the same way: a business buys a well-known platform, then spends a year bending its process to fit the software, or paying for customisation until the subscription no longer looks cheap. The better starting point is your own pipeline. How does an enquiry arrive, who touches it, what must happen before a quote goes out, and where do deals quietly stall? If that process is fairly standard, an off-the-shelf CRM will serve you well and quickly.",
          ],
          [
            "If, on the other hand, your stages, fields and follow-up rules are specific to your trade, a ",
            { text: "custom CRM built around your process", href: "https://www.dezignloop.com/services/custom-crm-development" },
            " can remove the daily friction instead of formalising it. DezignLoop, our US-facing brand, builds CRMs with the pipeline stages and reminders a business actually uses, while the contract and payments sit with CORETECH SOLUTIONS LTD, the same company behind this site.",
          ],
        ],
      },
      {
        heading: "Where off-the-shelf CRM genuinely wins",
        paragraphs: [
          [
            "Honesty matters here, because we build custom systems and still recommend ready-made ones when they fit. Off-the-shelf platforms are hard to beat when you need to be running this month, your team already knows the tool, and the built-in email, calendar and reporting features cover your needs. You also inherit years of polish, mobile apps and third-party integrations that no small custom build should try to recreate.",
          ],
        ],
        list: [
          "Fast start: accounts, imports and basic pipelines can be live in days rather than weeks.",
          "Familiar tools: new hires may already know the platform, which shortens training.",
          "Built-in ecosystem: integrations with common marketing, accounting and support tools are usually ready-made.",
          "Predictable subscription: the monthly cost is known, even if it grows with seats and add-ons.",
        ],
      },
      {
        heading: "Where a custom CRM earns its keep",
        paragraphs: [
          [
            "Custom CRM makes sense when the workaround cost exceeds the build cost. That usually shows up as spreadsheets living alongside the CRM, staff keeping the real notes in their inbox, or managers exporting data every week to build the report the platform cannot produce. A system shaped to your workflow, delivered through our ",
            { text: "custom software service", href: "/services/custom-software" },
            ", can put the pipeline, documents, reminders and reporting in one place, with roles and permissions that match how your team really works.",
          ],
          [
            "There is also the ownership question. With a custom system you own the code and the data model, and there are no per-seat fees as the team grows. That does not make it free: hosting, updates, backups and support still need a plan, which is why our ",
            { text: "maintenance and support service", href: "/services/maintenance-support" },
            " exists alongside every build. The honest comparison is total cost and daily fit over several years, not this month's subscription against a one-off build quote.",
          ],
        ],
      },
      {
        heading: "A simple way to decide",
        paragraphs: [
          [
            "Write your pipeline on one page, exactly as it happens today, including the awkward steps. Then test any off-the-shelf CRM against that page during its trial: can it hold your fields, enforce your follow-up timing, and produce your weekly report without exports and manual fixes? If yes, buy it and spend your energy selling. If every answer needs an add-on, a workaround or a shrug, price the custom route properly before renewing another year of friction.",
          ],
          [
            "Cost thinking from our guide on ",
            { text: "what drives a custom software quote", href: "/blog/how-much-does-custom-software-cost" },
            " applies directly here: users, integrations and data complexity move the number. And once the CRM question is settled, ",
            { text: "AI automation for follow-up and admin", href: "/blog/ai-automation-for-small-business-where-to-start" },
            " is often the next lever, because a tidy pipeline is exactly what automation needs to work safely.",
          ],
        ],
      },
      {
        heading: "Talk it through before you commit",
        paragraphs: [
          [
            "Whichever route you choose, plan the migration and training as seriously as the software. Clean the contact list before importing it, agree who updates records and when, and give the team a short, written routine for new enquiries. Most CRM failures are adoption failures, not feature failures, and a simple routine that everyone follows beats a powerful system that only one person understands.",
          ],
          [
            "You do not need to decide alone, and you should be wary of anyone who recommends custom software for every business. Tell us how enquiries move through your team today and where they get stuck. We will say plainly whether an off-the-shelf platform, a custom CRM, or a smaller internal tool is the sensible route, and scope it in writing if we are the right people to build it.",
          ],
          [
            "One more check is worth doing whichever route you lean towards: data export. Before signing, confirm you can take your contacts, history and documents out in a usable format, and ask what happens to your data if you cancel or change provider. Businesses rarely regret asking this question early, and often regret discovering the answer during a messy exit. The same applies to access: your team should hold the admin accounts, not depend on a former employee or a supplier to let you into your own customer records.",
          ],
          [
            "Start with the ",
            { text: "project questionnaire", href: "/questionnaire?service=custom-software" },
            " for a structured brief, or use the ",
            { text: "contact page", href: "/contact" },
            " if you would rather describe the problem in your own words. Support hours are Monday to Friday, 9am to 6pm UK time, and we aim to acknowledge messages within two business days.",
          ],
        ],
      },
    ],
    cta: {
      heading: "Not sure which CRM route fits?",
      text: "Describe your pipeline and where follow-up breaks down. We will tell you honestly whether off-the-shelf, custom, or something smaller is the right answer.",
      href: "/contact",
      label: "Contact CoreTechSolution",
    },
  },
  {
    slug: "ai-automation-for-small-business-where-to-start",
    title: "AI Automation for Small Business: Where to Start Without the Hype",
    description:
      "AI automation works best on one repetitive workflow at a time. A practical starting guide for US and UK small businesses: what to automate first, guardrails, and human approval.",
    category: "AI automation",
    date: "2026-12-30",
    readingTime: "5 min read",
    image: "https://images.pexels.com/photos/7989234/pexels-photo-7989234.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "Overhead view of laptops and documents on a desk during a working session",
    imageCredit: "Photo by Mikhail Nilov on Pexels",
    takeaways: [
      "Start with one repetitive, rules-based workflow, not a company-wide AI transformation.",
      "Good first candidates: enquiry follow-up, document sorting, invoice reminders and weekly reporting.",
      "Keep a human approving anything customer-facing until the system has earned trust.",
      "Measure time saved and errors caught; if a workflow cannot be measured, it is not ready to automate.",
    ],
    sections: [
      {
        heading: "Automation first, AI where it helps",
        paragraphs: [
          [
            "Most small businesses do not need an AI strategy. They need the Tuesday-afternoon admin to stop eating the week: enquiries answered late, invoices chased from memory, documents re-typed between systems, reports assembled by hand every Friday. Automation handles the predictable movement of information between tools. AI earns its place where judgement is needed, such as drafting a reply, sorting an enquiry, or summarising a call into your CRM.",
          ],
          [
            "Our ",
            { text: "AI and business automation service", href: "/services/ai-automation" },
            " is built on that order: map the workflow, automate the rules, add AI steps with guardrails, logging and fallback routes, and keep human review where it matters. The same approach runs through ",
            { text: "TechCore Studio AI automation services", href: "https://techcorestudio.com/services/ai-automation" },
            ", our UK-facing brand, for businesses that want the work delivered under that name.",
          ],
        ],
      },
      {
        heading: "Pick the first workflow like an owner",
        paragraphs: [
          [
            "The best first workflow is boring, frequent and measurable. It happens every week, follows rules your team can explain, and its cost is visible in hours or missed follow-ups. If a process is rare, chaotic, or different every time, fix the process first; automating confusion only produces faster confusion.",
          ],
        ],
        list: [
          "Enquiry follow-up: capture every website and email enquiry, create the CRM record, and remind the right person until it is answered.",
          "Document handling: sort, rename and file invoices, forms and attachments, with a person checking anything unusual.",
          "Invoice and payment reminders: polite, scheduled chasing that does not depend on someone remembering.",
          "Weekly reporting: pull the numbers you already review into one summary, instead of rebuilding the same spreadsheet.",
          "Drafting first replies: AI prepares the draft from your approved wording, and your team approves before anything is sent.",
        ],
      },
      {
        heading: "Guardrails are not optional",
        paragraphs: [
          [
            "Any system that touches customers, money or records needs limits. Decide what the automation may do alone, what needs approval, and what it must never do. Sending quotes, issuing refunds and changing customer records deserve a human decision, at least until the system has a track record. Logging matters too: when something odd happens, you should be able to see what the system did, when, and based on what information.",
          ],
          [
            "This is also where the difference between a chatbot and an agent matters. A chatbot answers questions and captures leads; an agent takes actions across your tools. ",
            { text: "TechCore Studio AI agent development", href: "https://techcorestudio.com/services/ai-agent-development" },
            " builds agents with approval steps and activity logs for exactly this reason. Start at the level your risk allows, prove it on one workflow, then widen the permissions deliberately.",
          ],
        ],
      },
      {
        heading: "What it should cost you in effort",
        paragraphs: [
          [
            "We will not promise that automation pays for itself in a fortnight; that kind of claim is a sales line, not a plan. A fair expectation is a scoped first workflow, built and tested against real examples from your business, with training notes so your team can run it. Your part is honest input: examples of good and bad enquiries, the wording you approve, and one person who owns the process after launch.",
          ],
          [
            "Budget thinking follows the same rules as any software project, which we explain in ",
            { text: "how much custom software costs and what drives the quote", href: "/blog/how-much-does-custom-software-cost" },
            ". And if your customer records are scattered, read ",
            { text: "custom CRM vs off-the-shelf CRM", href: "/blog/custom-crm-vs-off-the-shelf-crm" },
            " first, because automation works far better when the underlying pipeline is tidy.",
          ],
        ],
      },
      {
        heading: "A calm way to begin",
        paragraphs: [
          [
            "It also helps to name one owner inside your business from day one. That person approves wording, checks the logs each week, and decides when a rule should change. Automation without an owner drifts; automation with an owner improves, because every exception becomes a small, deliberate decision instead of a silent workaround nobody remembers making.",
          ],
          [
            "Choose one workflow, write down how it runs today, and note where it stalls or goes wrong. That one page is enough for a serious conversation about scope, guardrails and cost, with no hype and no obligation to automate everything at once. CoreTechSolution is a trading name of CORETECH SOLUTIONS LTD (company number 17242506); DezignLoop and TechCore Studio are brands of the same company, so you always know which business you are contracting with.",
          ],
          [
            "Finally, measure the before and after honestly. Note how long the workflow takes today, how often follow-up is missed, and how many errors reach customers. After launch, compare the same numbers over a few weeks. If the improvement is real, you have evidence for the next workflow. If it is not, you have learned cheaply on one process instead of betting the whole operation on a promise. That evidence-led pace is slower than the hype, but it is how automation becomes a habit your team trusts rather than a tool they quietly work around.",
          ],
          [
            "Use the ",
            { text: "project questionnaire", href: "/questionnaire?service=ai-chatbot-automation" },
            " to describe the workflow you have in mind, or the ",
            { text: "contact page", href: "/contact" },
            " to talk it through. We will tell you plainly if the workflow is ready, what we would automate first, and what we would leave in human hands.",
          ],
        ],
      },
    ],
    cta: {
      heading: "Have one workflow that eats your week?",
      text: "Tell us how it runs today and where it stalls. We will scope a safe first automation with human approval built in.",
      href: "/questionnaire?service=ai-chatbot-automation",
      label: "Start the project questionnaire",
    },
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function relatedBlogPosts(slug: string) {
  return blogPosts.filter((post) => post.slug !== slug);
}
