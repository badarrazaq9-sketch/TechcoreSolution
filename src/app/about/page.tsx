import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/SiteChrome";
import { processSteps, site } from "@/lib/site";
export const metadata: Metadata={title:"About",description:"About CoreTechSolution Ltd, how we work and how to contact the company.",alternates:{canonical:"/about"}};
export default function About(){return <main className="page-shell">
 <PageIntro eyebrow="About" title="A practical technology partner, without the theatre."><p>{site.legalName} plans, builds and supports websites, custom software and business automation for clients who value clear scope and accountable delivery.</p></PageIntro>
 <section className="split"><div><h2>How we work</h2></div><div><ul className="checklist"><li>We define the outcome before recommending technology.</li><li>Quotes separate included work, exclusions and optional items.</li><li>Delivery is staged so progress can be reviewed.</li><li>Changes are priced and approved before they are added.</li><li>Launch includes handover notes and a support route.</li></ul></div></section>
 <section style={{marginTop:"4rem"}}><h2>Our delivery process</h2><div className="process" style={{marginTop:"2rem"}}>{processSteps.map(([n,t,d])=><article key={n}><span className="number">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
 <section className="notice" style={{marginTop:"4rem"}}><h2>Company contact</h2><p>{site.legalName}, {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postcode}, {site.address.country}. Call or WhatsApp <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}</a>, or use our <Link href="/contact">contact form</Link>. Compare <Link href="/services">our services</Link>, <Link href="/pricing">how pricing works</Link> and <Link href="/work">how we present our work</Link>, or answer the <Link href="/questionnaire">project questionnaire</Link> to tell us about your project.</p><p><Link href="/company-information">View company information</Link></p></section>
</main>}
