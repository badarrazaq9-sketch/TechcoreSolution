import type { Metadata } from "next";
import Link from "next/link";
import SubmissionForm from "@/components/site/SubmissionForm";
import { PageIntro } from "@/components/site/SiteChrome";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund request",
  description: "Request a refund from CoreTechSolution Ltd for DezignLoop, TechCore Studio or CoreTechSolution services.",
  alternates: { canonical: "/refund-request" },
};

export default function RefundRequest() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="Refund request" title="Request a refund.">
        <p>
          Payments for DezignLoop and TechCore Studio projects are processed by CoreTechSolution Ltd, so
          your card or bank statement may show CoreTechSolution Ltd. If you would like a refund, please
          send your request here and we aim to acknowledge it within 2 business days.
        </p>
      </PageIntro>
      <div className="contact-grid">
        <aside className="card">
          <h2>Before you send</h2>
          <p>Please read our <Link href="/refund-policy">refund policy</Link> and <Link href="/cancellation-policy">cancellation policy</Link> first, so you know what is covered.</p>
          <p>Related pages: <Link href="/delivery-policy">service delivery policy</Link>, <Link href="/terms-of-service">terms of service</Link>, <Link href="/pricing">pricing</Link> and <Link href="/company-information">company information</Link>. If the issue is about service quality rather than payment, use the <Link href="/complaint">complaint form</Link>; for general questions, use our <Link href="/contact">contact form</Link>.</p>
          <p>Our brands: payments for <a href="https://dezignloop.com" target="_blank" rel="noopener noreferrer">DezignLoop</a> and <a href="https://techcorestudio.com" target="_blank" rel="noopener noreferrer">TechCore Studio</a> projects are processed by CORETECH SOLUTIONS LTD, so refund requests for either brand are handled here.</p>
          <p><strong>Please include:</strong> your invoice number, the payment date, the amount and currency, and the reason for your request.</p>
          <p>Approved refunds are returned to the original payment method. Please do not send full payment card details through this form.</p>
          <p><strong>Prefer WhatsApp?</strong><br /><a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">Message {site.phoneDisplay} on WhatsApp</a></p>
        </aside>
        <SubmissionForm kind="refund" />
      </div>
    </main>
  );
}
