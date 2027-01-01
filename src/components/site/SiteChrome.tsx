import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/lib/site";

const nav = [
  ["Services", "/services"],
  ["Work", "/work"],
  ["Blog", "/blog"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Complaints", "/complaint"],
  ["Refund", "/refund-request"],
];

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="CoreTechSolution home">
        <Image className="brand-logo" src="/logo.svg" alt="CoreTechSolution Ltd" width={276} height={48} priority />
      </Link>
      <nav aria-label="Main navigation">
        {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="button button-small" href="/contact">Start a project</Link>
    </header>
  );
}

export function SupportBar() {
  return (
    <div className="support-bar" aria-label="Customer support">
      <span>Need help?</span>
      <Link href="/contact">Contact us</Link>
      <Link href="/complaint">Make a complaint</Link>
      <Link href="/refund-request">Request a refund</Link>
      <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {site.phoneDisplay}</a>
      <a href={site.supportEmailHref}>{site.supportEmail}</a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-help">
        <div>
          <h2>Need help with a project or payment?</h2>
          <p>Contact us, make a complaint, or request a refund. Every message goes to our admin team.</p>
        </div>
        <div className="footer-help-actions">
          <Link className="button" href="/contact">Contact us</Link>
          <Link className="button secondary-light" href="/complaint">Make a complaint</Link>
          <Link className="button secondary-light" href="/refund-request">Request a refund</Link>
        </div>
      </div>
      <div className="footer-grid">
        <div className="footer-brand-col">
          <Image className="footer-logo" src="/logo-dark.svg" alt="CoreTechSolution Ltd" width={322} height={56} />
          <p>{site.description}</p>
          <p className="footer-note">CoreTechSolution Ltd is a trading name of CORETECH SOLUTIONS LTD. DezignLoop and TechCore Studio are brands of CORETECH SOLUTIONS LTD (company number 17242506), which operates <a href="https://dezignloop.com" target="_blank" rel="noopener noreferrer">DezignLoop</a> and <a href="https://techcorestudio.com" target="_blank" rel="noopener noreferrer">TechCore Studio</a>. Payments for DezignLoop and TechCore Studio projects are processed by CORETECH SOLUTIONS LTD, so your card or bank statement may show CORETECH SOLUTIONS LTD.</p>
          <p>Registered office: {site.address.street}<br />{site.address.locality}, {site.address.region} {site.address.postcode}<br />{site.address.country}</p>
        </div>
        <div>
          <h2>Services</h2>
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>
          ))}
          <Link href="/services"><strong>View all services</strong></Link>
        </div>
        <div>
          <h2>Company</h2>
          <Link href="/about">About</Link>
          <Link href="/company-information">Company information</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/work">Work</Link>
          <Link href="/blog">Blog</Link>
        </div>
        <div className="footer-support">
          <h2>Support</h2>
          <Link href="/contact">Contact us</Link>
          <Link href="/questionnaire">Project questionnaire</Link>
          <Link href="/complaint">Make a complaint</Link>
          <Link href="/refund-request">Request a refund</Link>
          <a href={site.phoneHref}>Call {site.phoneDisplay}</a>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {site.phoneDisplay}</a>
          <a href={site.supportEmailHref}>{site.supportEmail}</a>
          <p>Support hours: Monday to Friday, 9am to 6pm UK time.</p>
        </div>
        <div>
          <h2>Policies</h2>
          <Link href="/refund-policy">Refund policy</Link>
          <Link href="/cancellation-policy">Cancellation policy</Link>
          <Link href="/delivery-policy">Service delivery</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/gdpr">GDPR</Link>
          <Link href="/terms-of-service">Terms of service</Link>
          <Link href="/cookie-policy">Cookie policy</Link>
          <Link href="/licenses">Licenses</Link>
        </div>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
        <span>coretechsolution.site</span>
      </div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="lead">{children}</div>
    </section>
  );
}

export function PolicyPage({ title, intro, sections }: { title: string; intro: string; sections: [string, string[]][] }) {
  return (
    <main className="page-shell policy">
      <PageIntro eyebrow="CoreTechSolution Ltd" title={title}><p>{intro}</p><p className="updated">Last updated: 18 December 2026</p></PageIntro>
      {sections.map(([heading, paragraphs]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
        </section>
      ))}
      <section className="notice">
        <h2>Questions about this policy</h2>
        <p>Contact {site.legalName} (company number {site.companyNumber}) by email at <a href={site.supportEmailHref}>{site.supportEmail}</a>, through our <Link href="/contact">contact form</Link>, or call or WhatsApp <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}</a>. Our registered office is {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postcode}, {site.address.country}. We aim to acknowledge policy, billing, cancellation and refund messages within 2 business days.</p>
        <p>
          Related pages: <Link href="/company-information">Company information</Link> · <Link href="/pricing">Pricing</Link> ·{" "}
          <Link href="/delivery-policy">Service delivery</Link> · <Link href="/refund-policy">Refund policy</Link> ·{" "}
          <Link href="/cancellation-policy">Cancellation policy</Link> · <Link href="/terms-of-service">Terms of service</Link> ·{" "}
          <Link href="/privacy-policy">Privacy policy</Link> · <Link href="/gdpr">GDPR</Link> · <Link href="/cookie-policy">Cookie policy</Link> · <Link href="/licenses">Licenses</Link> · <Link href="/portfolio">Portfolio</Link>
        </p>
      </section>
    </main>
  );
}
