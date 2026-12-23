import type { Metadata } from "next";
import Link from "next/link";
import SubmissionForm from "@/components/site/SubmissionForm";
import { PageIntro } from "@/components/site/SiteChrome";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Complaints",
  description: "Make a complaint to CoreTechSolution Ltd about DezignLoop, TechCore Studio or CoreTechSolution services.",
  alternates: { canonical: "/complaint" },
};

export default function Complaint() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="Complaints" title="Tell us what went wrong.">
        <p>
          CoreTechSolution Ltd operates DezignLoop and TechCore Studio. If something about our service,
          billing or communication has not met your expectations, please tell us here. We aim to
          acknowledge complaints within 2 business days, Monday to Friday excluding United Kingdom
          public holidays.
        </p>
      </PageIntro>
      <div className="contact-grid">
        <aside className="card">
          <h2>How complaints are handled</h2>
          <p>Your complaint goes directly to company management and is reviewed privately.</p>
          <p><strong>Please include:</strong> the brand you dealt with, your project or invoice reference if you have one, what happened, and the outcome you are looking for.</p>
          <p>For billing questions see our <Link href="/refund-policy">refund policy</Link>. To request a refund, use the <Link href="/refund-request">refund request form</Link>.</p>
          <p>Please do not send passwords, one time codes or full payment card details through this form.</p>
          <p><strong>Prefer WhatsApp?</strong><br /><a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">Message {site.phoneDisplay} on WhatsApp</a></p>
        </aside>
        <SubmissionForm kind="complaint" />
      </div>
    </main>
  );
}
