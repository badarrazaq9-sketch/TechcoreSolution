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
          <p>For billing questions, email hello@coretechsolution.site with your invoice number or call +44 7828 704078.</p>
        </div>
      </section>

      <section className="notice" style={{ marginTop: "3rem" }}>
        <h2>Get a scoped estimate</h2>
        <p>Share the outcome, deadline, existing systems and budget range if known. We will tell you if discovery is needed before a reliable fixed quote.</p>
        <p><Link className="button" href="/contact">Request an estimate</Link></p>
      </section>
    </main>
  );
}
