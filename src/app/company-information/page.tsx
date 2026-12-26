import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/SiteChrome";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company information",
  description: "Business model, company identity, address, support contact and payment information for CoreTechSolution Ltd.",
  alternates: { canonical: "/company-information" },
};

export default function CompanyInformation() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="Company information" title="Who you are contracting with.">
        <p>
          CORETECH SOLUTIONS LTD (company number 17242506) is a United Kingdom digital services business. We plan, build and support
          websites, custom software, AI and business automation, and maintenance services for business
          clients. We sell services scoped in a written proposal or agreement and deliver them online.
          We do not sell physical goods through this website.
        </p>
      </PageIntro>

      <table className="table"><tbody>
        <tr><th>Legal name</th><td>{site.legalName}</td></tr>
        <tr><th>Trading name</th><td>CoreTechSolution Ltd is a trading name of {site.legalName}.</td></tr>
        <tr><th>Company number</th><td>{site.companyNumber}</td></tr>
        <tr><th>Website</th><td>{site.url}</td></tr>
        <tr><th>Business model</th><td>Digital services sold by written proposal, statement of work or support plan. Prices, milestones, delivery dates and acceptance criteria are confirmed before payment is requested.</td></tr>
        <tr><th>Services</th><td><Link href="/services/web-development">Web development</Link>, <Link href="/services/custom-software">custom software</Link>, <Link href="/services/ai-automation">AI and business automation</Link>, <Link href="/services/maintenance-support">maintenance and support</Link>. See <Link href="/services">all services</Link>.</td></tr>
        <tr><th>Delivery</th><td>Online delivery, such as a live website, software release, automation workflow, documentation, report or support activity. No physical shipping.</td></tr>
        <tr><th>Registered office</th><td>{site.address.street}, {site.address.locality}, {site.address.region} {site.address.postcode}, {site.address.country}</td></tr>
        <tr><th>Support email</th><td><a href={site.supportEmailHref}>{site.supportEmail}</a></td></tr>
        <tr><th>Telephone and WhatsApp</th><td><a href={site.phoneHref}>{site.phoneDisplay}</a> · <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></td></tr>
        <tr><th>Support hours</th><td>Monday to Friday, 9am to 6pm UK time, excluding United Kingdom public holidays. We aim to acknowledge sales, support, billing, cancellation and refund messages within 2 business days.</td></tr>
        <tr><th>Company registration</th><td>{site.legalName}, registered in the United Kingdom, company number {site.companyNumber}.</td></tr>
      </tbody></table>

      <section className="split" style={{ marginTop: "4rem" }}>
        <div><h2>How buying works</h2></div>
        <ul className="checklist">
          <li>We discuss the outcome, scope, constraints and deadline.</li>
          <li>You receive a written proposal with deliverables, exclusions, price, currency, taxes, milestones and target dates.</li>
          <li>Work starts after acceptance and any agreed deposit or first milestone payment.</li>
          <li>Delivery is reviewed against written acceptance criteria.</li>
          <li>Support after launch follows the agreed defect period or support plan.</li>
        </ul>
      </section>

      <section className="notice" style={{ marginTop: "3rem" }}>
        <h2>Merchant, invoice and payment identity</h2>
        <p>
          Invoices and payment requests should identify {site.legalName}, this website, the service purchased,
          invoice number, amount, currency, taxes where applicable and due date. Payment may be requested by
          bank transfer, card or PayPal where that method is offered on the invoice. Card and bank credentials
          are entered with the payment provider or your bank, not sent to us by email. If a payment request,
          statement descriptor or sender does not match your written agreement, email support@coretechsolution.site, use our contact form or WhatsApp before paying.
        </p>
        <p>
          Read our <Link href="/pricing">pricing</Link>, <Link href="/delivery-policy">service delivery policy</Link>,{" "}
          <Link href="/refund-policy">refund policy</Link>, <Link href="/cancellation-policy">cancellation policy</Link>,{" "}
          <Link href="/terms-of-service">terms of service</Link> and <Link href="/privacy-policy">privacy policy</Link>. You can also <Link href="/contact">contact us</Link>, <Link href="/complaint">make a complaint</Link> or <Link href="/refund-request">request a refund</Link>. Our brands are <a href="https://dezignloop.com" target="_blank" rel="noopener noreferrer">DezignLoop</a> and <a href="https://techcorestudio.com" target="_blank" rel="noopener noreferrer">TechCore Studio</a>.
        </p>
      </section>
    </main>
  );
}
