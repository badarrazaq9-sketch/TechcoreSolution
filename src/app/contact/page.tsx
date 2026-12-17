import type { Metadata } from "next";
import ContactForm from "@/components/site/ContactForm";
import { PageIntro } from "@/components/site/SiteChrome";
import { site } from "@/lib/site";
export const metadata: Metadata={title:"Contact",description:"Contact CoreTechSolution Ltd about websites, custom software, automation or support.",alternates:{canonical:"/contact"}};
export default function Contact(){return <main className="page-shell">
 <PageIntro eyebrow="Contact" title="Tell us what you need to achieve."><p>Use the form or contact us directly. Please do not send passwords, payment card details or confidential files through this form.</p></PageIntro>
 <div className="contact-grid">
  <aside className="card"><h2>Direct contact</h2><p><strong>Email</strong><br/><a href={`mailto:${site.email}`}>{site.email}</a></p><p><strong>Phone</strong><br/><a href={site.phoneHref}>{site.phoneDisplay}</a></p><p><strong>Address</strong><br/>{site.address.street}<br/>{site.address.locality}, {site.address.region} {site.address.postcode}<br/>{site.address.country}</p><p>For billing or refund questions, include your invoice number so we can locate the agreement quickly.</p></aside>
  <ContactForm />
 </div>
</main>}
