import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "CoreTechSolution Ltd portfolio: our brands DezignLoop and TechCore Studio, and the website, software and automation work we scope and deliver.",
  alternates: { canonical: "/portfolio" },
};

const brands = [
  ["DezignLoop", "Design and software for US businesses: websites, branding, e-commerce and marketing that turns visitors into enquiries.", "https://dezignloop.com", "Visit DezignLoop"],
  ["TechCore Studio", "Software and technology for UK businesses: web applications, custom software, automation and ongoing technical support.", "https://techcorestudio.com", "Visit TechCore Studio"],
];

const examples = [
  ["Business website rebuild", "A clearer service structure, faster pages, working enquiry forms and Search Console foundations.", "/services/web-development", "Explore web development"],
  ["Operations dashboard", "A role based internal system replacing spreadsheet tracking with auditable workflows.", "/services/custom-software", "Explore custom software"],
  ["Automation workflow", "Enquiry routing, document handling and reporting automation with human review points.", "/services/ai-automation", "Explore AI and business automation"],
  ["Ongoing website support", "Updates, monitoring, small improvements and technical help after launch, with a clear activity summary.", "/services/maintenance-support", "Explore maintenance and support"],
];

export default function Portfolio() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="Portfolio" title="Our brands and the work behind them.">
        <p>CoreTechSolution Ltd is a trading name of CORETECH SOLUTIONS LTD (company number 17242506), the company behind DezignLoop and TechCore Studio. We do not publish client names, logos, ratings or results without permission and evidence; the examples below describe the type of work we scope and deliver.</p>
      </PageIntro>
      <div className="grid">
        {brands.map(([t, d, href, label]) => (
          <article className="card" key={t}>
            <span className="number">Brand</span>
            <h2 style={{ fontSize: "2rem" }}>{t}</h2>
            <p>{d}</p>
            <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          </article>
        ))}
        {examples.map(([t, d, href, label], i) => (
          <article className="card" key={t}>
            <span className="number">Example 0{i + 1}</span>
            <h2 style={{ fontSize: "2rem" }}>{t}</h2>
            <p>{d}</p>
            <Link href={href}>{label}</Link>
          </article>
        ))}
      </div>
      <section className="notice" style={{ marginTop: "3rem" }}>
        <h2>Want work like this?</h2>
        <p>See <Link href="/work">how we present our work</Link>, browse <Link href="/services">all CoreTechSolution services</Link> and <Link href="/pricing">how pricing works</Link>, or answer the <Link href="/questionnaire">project questionnaire</Link> to describe the outcome you need.</p>
        <p><Link className="button" href="/contact">Start a project</Link></p>
      </section>
    </main>
  );
}
