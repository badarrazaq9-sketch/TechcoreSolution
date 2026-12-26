import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/SiteChrome";

export const metadata: Metadata = {
  title: "Pricing",
  description: "How CoreTechSolution Ltd prices digital services, deposits, milestones, taxes, third party costs, cancellation and refunds.",
  alternates: { canonical: "/pricing" },
};

export default function Pricing() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="Pricing" title="Quoted in writing before work begins.">
        <p>
          CoreTechSolution Ltd sells custom digital services, not a fixed catalogue of physical products.
          The price depends on scope, integrations, content, data, security and support needs. We therefore
          provide a written proposal after understanding the requirement, rather than publishing a misleading
          single price for every project. No payment is requested until the scope and price have been accepted.
        </p>
      </PageIntro>


      <section style={{ marginTop: "2rem" }}>
        <h2>Indicative price ranges (GBP)</h2>
        <p>
          The ranges below are indicative only, to help you budget. Your final price is confirmed in a written
          proposal based on scope, and no payment is requested until you accept it. Prices exclude VAT; VAT,
          where applicable, is shown separately on the invoice.
        </p>
      </section>

      <table className="table">
        <thead><tr><th>Service</th><th>Indicative range</th><th>Typical payment structure</th></tr></thead>
        <tbody>
          <tr><td>Discovery and scoping</td><td>£250 – £750 fixed fee</td><td>Payable in advance; credited against a larger project where stated in the proposal</td></tr>
          <tr><td><Link href="/services/web-development">Business website</Link></td><td>£1,500 – £5,000</td><td>30% deposit to start, 40% at agreed mid milestone, 30% on launch</td></tr>
          <tr><td><Link href="/services/web-development">E-commerce website</Link></td><td>£3,000 – £8,000</td><td>30% deposit, milestone payments, balance on launch</td></tr>
          <tr><td><Link href="/services/custom-software">Custom software / web application</Link></td><td>£5,000 – £25,000+ by stage</td><td>Stage-by-stage fixed prices, each stage invoiced before it begins</td></tr>
          <tr><td><Link href="/services/ai-automation">AI and business automation</Link></td><td>£1,500 – £10,000</td><td>30% deposit, balance on tested delivery</td></tr>
          <tr><td>SEO</td><td>£500 – £1,500 per month</td><td>Monthly in advance, no long lock-in; cancel with written notice</td></tr>
          <tr><td><Link href="/services/maintenance-support">Maintenance and support</Link></td><td>£99 – £499 per month</td><td>Monthly in advance; cancel with written notice</td></tr>
        </tbody>
      </table>

      <p style={{ marginTop: "1rem" }}>
        Small projects may be split 50% to start and 50% on completion. Larger projects are split into
        milestones so you never pay for the whole project upfront. Card payments are processed by
        CORETECH SOLUTIONS LTD and may appear on your statement as CORETECH SOLUTIONS LTD.
      </p>

      <table className="table">
        <thead><tr><th>Engagement</th><th>How it is priced</th><th>What you receive before payment</th></tr></thead>
        <tbody>
          <tr><td>Discovery and scoping</td><td>Fixed fee, or included in a larger proposal where stated</td><td>Goals, scope, risks, recommended route, estimate basis and next step</td></tr>
          <tr><td>Website build</td><td>Fixed price for a defined scope, normally split into milestones</td><td>Pages or features, content responsibilities, exclusions, timeline, acceptance criteria and payment schedule</td></tr>
          <tr><td>Custom software</td><td>Fixed price by stage or milestone where requirements are known; capped discovery first where they are not</td><td>Workflow, users, data model, integrations, security needs, test plan and milestone dates</td></tr>
          <tr><td>Automation or integration</td><td>Fixed stage price where inputs and tools are known; otherwise discovery first</td><td>Workflow map, tools, data access, guardrails, fallback route and test plan</td></tr>
          <tr><td>Maintenance and support</td><td>Monthly plan or pre-approved support block</td><td>Included tasks, contact route, response targets, reporting, renewal and cancellation terms</td></tr>
        </tbody>
      </table>

      <section className="split" style={{ marginTop: "4rem" }}>
        <div><h2>Payment terms made clear</h2></div>
        <ul className="checklist">
          <li>The proposal and invoice state the service, total or milestone amount, currency, taxes where applicable and due date.</li>
          <li>A deposit may be required to reserve capacity and start discovery, design or development. The amount and what it covers are stated before payment.</li>
          <li>Milestone payments are linked to the deliverables and acceptance criteria in the proposal.</li>
          <li>Change requests are estimated and approved in writing before extra work is done. We do not add surprise charges for work outside the agreed scope.</li>
          <li>Third party costs such as domains, hosting, software licences, paid APIs and stock assets are identified separately where practical and may be payable in advance.</li>
          <li>Payment may be requested by bank transfer, card or PayPal where offered on the invoice. Card and bank credentials are entered with the payment provider or your bank.</li>
          <li>A quote is valid for the period stated in the proposal, or 30 calendar days if no period is stated.</li>
        </ul>
      </section>

      <section className="split" style={{ marginTop: "4rem" }}>
        <div><h2>Delivery, cancellation and refunds</h2></div>
        <div>
          <p>
            Delivery is digital and target dates are confirmed in the proposal. Typical planning ranges and
            the review process are explained in our <Link href="/delivery-policy">service delivery policy</Link>.
          </p>
          <p>
            If you cancel before work starts, during a project or at a milestone, the settlement is explained in
            our <Link href="/cancellation-policy">cancellation policy</Link>. Refund eligibility, decision time,
            payment to the original payment method and bank posting time are explained in our{" "}
            <Link href="/refund-policy">refund policy</Link>.
          </p>
          <p>For billing questions, email support@coretechsolution.site with your invoice number, use our <Link href="/contact">contact form</Link>, or call or WhatsApp +44 7828 704078.</p>
        </div>
      </section>

      <section className="notice" style={{ marginTop: "3rem" }}>
        <h2>Get a scoped estimate</h2>
        <p>Share the outcome, deadline, existing systems and budget range if known. We will tell you if discovery is needed before a reliable fixed quote.</p>
        <p><Link className="button" href="/contact">Get a free quote</Link></p><p style={{ marginTop: "1rem" }}>Not sure which service you need? Compare <Link href="/services">all CoreTechSolution services</Link>, including <Link href="/services/web-development">web development</Link>, <Link href="/services/custom-software">custom software</Link> and <Link href="/services/ai-automation">AI and business automation</Link>. Specialist AI work is also available from our brands: <a href="https://www.dezignloop.com/services/ai-chatbot-development" target="_blank" rel="noopener noreferrer">DezignLoop AI chatbot development</a> and <a href="https://techcorestudio.com/services/ai-agent-development" target="_blank" rel="noopener noreferrer">TechCore Studio AI agent development</a>.</p>
      </section>
    </main>
  );
}
