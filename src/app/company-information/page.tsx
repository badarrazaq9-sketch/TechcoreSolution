import type { Metadata } from "next";
import { PageIntro } from "@/components/site/SiteChrome";
import { site } from "@/lib/site";
export const metadata: Metadata={title:"Company information",description:"Company and contact information for CoreTechSolution Ltd.",alternates:{canonical:"/company-information"}};
export default function CompanyInformation(){return <main className="page-shell">
 <PageIntro eyebrow="Company information" title="Who you are contracting with."><p>This page identifies the business behind coretechsolution.site and the contact route for sales, support, billing and policy questions.</p></PageIntro>
 <table className="table"><tbody>
 <tr><th>Legal / trading name</th><td>{site.legalName}</td></tr>
 <tr><th>Website</th><td>{site.url}</td></tr>
 <tr><th>Address</th><td>{site.address.street}, {site.address.locality}, {site.address.region} {site.address.postcode}, {site.address.country}</td></tr>
 <tr><th>Email</th><td><a href={`mailto:${site.email}`}>{site.email}</a></td></tr>
 <tr><th>Phone</th><td><a href={site.phoneHref}>{site.phoneDisplay}</a></td></tr>
 <tr><th>Services</th><td>Web development, custom software, AI and business automation, maintenance and support.</td></tr>
 <tr><th>Company registration</th><td>Registration details will be shown here once confirmed for publication. Do not rely on any other company number shown on older copied pages.</td></tr>
 </tbody></table>
 <section className="notice" style={{marginTop:"3rem"}}><h2>Merchant and invoice identity</h2><p>Invoices, payment requests and support replies should identify {site.legalName}, the service purchased, the amount, currency, due date and this website. If a payment request does not match your written agreement, contact us before paying.</p></section>
</main>}
