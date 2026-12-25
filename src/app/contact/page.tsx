import type { Metadata } from "next";
import ContactForm from "@/components/site/ContactForm";
import { PageIntro } from "@/components/site/SiteChrome";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact CoreTechSolution Ltd for sales, support, billing, cancellation and refund questions.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="Contact" title="Tell us what you need to achieve.">
        <p>
          Contact CoreTechSolution Ltd about a new website, software or automation project, an existing
          service, an invoice, cancellation or a refund. We aim to acknowledge messages within 2 business
          days, Monday to Friday, 9am to 6pm UK time, excluding United Kingdom public holidays.
        </p>
      </PageIntro>
      <div className="contact-grid">
        <aside className="card">
          <h2>Direct contact</h2>
          <p><strong>Telephone and WhatsApp</strong><br /><a href={site.phoneHref}>{site.phoneDisplay}</a><br /><a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></p>
          <p><strong>Email</strong><br /><a href={site.supportEmailHref}>{site.supportEmail}</a></p>
          <p><strong>Address</strong><br />{site.address.street}<br />{site.address.locality}, {site.address.region} {site.address.postcode}<br />{site.address.country}</p>
          <h2>What to include</h2>
          <p><strong>New project:</strong> business goal, must have features, existing systems, deadline and budget range if known.</p>
          <p><strong>Support:</strong> project reference, page or workflow, steps to reproduce the issue, expected result and actual result.</p>
          <p><strong>Billing, cancellation or refund:</strong> invoice number, payment date, amount, currency and the reason for your request. Use the subject Cancellation request or Refund request where relevant.</p>
          <p>Please do not send passwords, one time codes, full payment card details or confidential files through this form or WhatsApp.</p>
        </aside>
        <ContactForm />
      </div>
    </main>
  );
}
