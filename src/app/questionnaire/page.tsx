import type { Metadata } from "next";
import Link from "next/link";
import QuestionnaireForm from "@/components/site/QuestionnaireForm";
import { PageIntro } from "@/components/site/SiteChrome";
import { resolveQuestionnaireServiceSlug } from "@/lib/questionnaire";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Project Questionnaire",
  description:
    "Tell CoreTechSolution Ltd about your website, e-commerce, software, AI, SEO, branding or support project so we can reply with the right next step.",
  alternates: { canonical: "/questionnaire" },
};

export default async function Questionnaire({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const serviceParam = (await searchParams).service;
  const initialService = resolveQuestionnaireServiceSlug(
    Array.isArray(serviceParam) ? serviceParam[0] : serviceParam,
  );
  return (
    <main className="page-shell">
      <PageIntro eyebrow="Project questionnaire" title="Tell us about your project.">
        <p>
          Answer a few questions about what you need — a website, online store, custom software,
          AI chatbot or automation, AEO, SEO, logo and branding, or ongoing support. Your answers
          help us reply with the right next step and a written scope before any quote.
        </p>
      </PageIntro>
      <div className="contact-grid">
        <aside className="card">
          <h2>How it works</h2>
          <p><strong>1. Choose a service.</strong> The questions change to match what you need.</p>
          <p><strong>2. Share examples.</strong> Reference links and your current website help us understand your taste and starting point.</p>
          <p><strong>3. We reply by email.</strong> We aim to acknowledge messages within 2 business days, Monday to Friday, 9am to 6pm UK time, excluding United Kingdom public holidays.</p>
          <h2>Prefer to talk first?</h2>
          <p><strong>Telephone and WhatsApp</strong><br /><a href={site.phoneHref}>{site.phoneDisplay}</a><br /><a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></p>
          <p><strong>Email</strong><br /><a href={site.supportEmailHref}>{site.supportEmail}</a></p>
          <p>Please do not send passwords, one time codes, full payment card details or confidential files through this form or WhatsApp.</p>
          <h2>Helpful pages</h2>
          <p>Compare <Link href="/services">our services</Link> and <Link href="/pricing">how pricing works</Link> before you start, read <Link href="/about">about CoreTechSolution</Link> and our <Link href="/company-information">company information</Link>, or use the <Link href="/contact">contact form</Link> for a general question. How we handle your answers is explained in our <Link href="/privacy-policy">privacy policy</Link>.</p>
        </aside>
        <QuestionnaireForm initialService={initialService} />
      </div>
    </main>
  );
}
