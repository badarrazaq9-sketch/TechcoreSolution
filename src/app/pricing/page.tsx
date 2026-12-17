import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/SiteChrome";
export const metadata: Metadata={title:"Pricing",description:"How CoreTechSolution Ltd prices websites, software and automation, including milestones, deposits and change requests.",alternates:{canonical:"/pricing"}};
export default function Pricing(){return <main className="page-shell">
 <PageIntro eyebrow="Pricing" title="Quoted in writing before work begins."><p>Software pricing depends on scope, integrations, content, data and support needs. We therefore quote after discovery rather than publishing a misleading one price for every project.</p></PageIntro>
 <table className="table"><thead><tr><th>Engagement</th><th>How it is priced</th><th>What you receive before payment</th></tr></thead><tbody>
 <tr><td>Discovery and scoping</td><td>Fixed fee or included in a larger proposal, confirmed in advance</td><td>Goals, scope, risks, recommended route and next step</td></tr>
 <tr><td>Website or software build</td><td>Fixed price for defined scope, split into milestones</td><td>Deliverables, exclusions, timeline, acceptance criteria and payment schedule</td></tr>
 <tr><td>Automation or integration</td><td>Fixed stage price where inputs are known; otherwise capped discovery first</td><td>Workflow map, tools, data access needs, guardrails and test plan</td></tr>
 <tr><td>Maintenance and support</td><td>Monthly plan or pre-approved support block</td><td>Included tasks, response route, reporting and cancellation terms</td></tr>
 </tbody></table>
 <section className="split" style={{marginTop:"4rem"}}><div><h2>Payment principles</h2></div><ul className="checklist">
 <li>No work starts until scope and price are accepted in writing.</li>
 <li>Deposits and milestone payments are stated in the proposal and invoice.</li>
 <li>Change requests are estimated and approved before extra work is done.</li>
 <li>Third party costs such as hosting, domains, licences and paid APIs are identified separately where applicable.</li>
 <li>Currency, taxes and payment due dates are shown on the invoice.</li>
 <li>Refund and cancellation rights are published in our policies and confirmed in your agreement.</li></ul></section>
 <section className="notice" style={{marginTop:"3rem"}}><h2>Get a scoped estimate</h2><p>Share the outcome, deadline and any existing systems. We will tell you if discovery is needed before a reliable fixed quote.</p><p><Link className="button" href="/contact">Request an estimate</Link></p></section>
</main>}
