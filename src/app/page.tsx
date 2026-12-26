import Link from "next/link";
import { processSteps, services, site } from "@/lib/site";
import { AiServices } from "@/components/site/AiServices";
export default function Home(){
 return <main>
  <section className="hero">
   <div className="hero-copy">
    <p className="eyebrow">CoreTechSolution Ltd · United Kingdom</p>
    <h1>Practical software, clear scope, accountable delivery.</h1>
    <p className="lead">We help businesses plan, build and support websites, custom software and automation. Every project starts with written deliverables, milestones and acceptance criteria, so you know what you are buying before work begins.</p>
    <div className="hero-actions"><Link className="button" href="/contact">Get a free quote</Link><Link className="button secondary" href="/pricing">How pricing works</Link></div>
   </div>
   <aside className="hero-panel"><h2>Built for trust</h2><ul><li>Written proposal before payment</li><li>Milestone based delivery</li><li><Link href="/refund-policy">Refund policy</Link> and <Link href="/cancellation-policy">cancellation policy</Link> published</li><li>Direct contact details on every page</li><li>Support route after launch</li></ul></aside>
  </section>
  <section className="section">
   <div className="section-head"><p className="eyebrow">Services</p><h2>What we can build with you</h2><p className="lead">Focused services for businesses that need reliable digital systems without vague promises. See <Link href="/services">all CoreTechSolution services</Link> and <Link href="/pricing">how pricing works</Link>. Not sure where to start? Answer our <Link href="/questionnaire">project questionnaire</Link> and we will reply with the right next step.</p></div>
   <div className="grid">{services.map((s,i)=><article className="card" key={s.slug}><span className="number">0{i+1}</span><h3>{s.title}</h3><p>{s.summary}</p><Link href={`/services/${s.slug}`}>Explore {s.title.toLowerCase()}</Link></article>)}</div>
  </section>
  <section className="section brands-section">
   <div className="section-head"><p className="eyebrow">Our brands</p><h2>One company, two specialist brands</h2><p className="lead">CORETECH SOLUTIONS LTD (company number 17242506) is the company behind our client brands. Contracts, invoices and payments are handled by CORETECH SOLUTIONS LTD, while each brand serves its own clients and market.</p></div>
   <div className="brand-grid">
    <article className="brand-card">
     <p className="brand-market">United States</p>
     <h3>DezignLoop</h3>
     <p>Design and software for US businesses: websites, branding, e-commerce and marketing that turns visitors into enquiries.</p>
     <a className="brand-link" href="https://dezignloop.com" target="_blank" rel="noopener noreferrer">Visit DezignLoop <span aria-hidden="true">→</span></a>
     <p className="brand-note">Popular: <a href="https://www.dezignloop.com/services/ai-chatbot-development" target="_blank" rel="noopener noreferrer">DezignLoop AI chatbot development</a> · <a href="https://www.dezignloop.com/services/answer-engine-optimization-aeo-geo" target="_blank" rel="noopener noreferrer">DezignLoop answer engine optimisation (AEO/GEO)</a></p>
     <p className="brand-note">A brand of CORETECH SOLUTIONS LTD</p>
    </article>
    <article className="brand-card">
     <p className="brand-market">United Kingdom</p>
     <h3>TechCore Studio</h3>
     <p>Software and technology for UK businesses: web applications, custom software, automation and ongoing technical support.</p>
     <a className="brand-link" href="https://techcorestudio.com" target="_blank" rel="noopener noreferrer">Visit TechCore Studio <span aria-hidden="true">→</span></a>
     <p className="brand-note">Popular: <a href="https://techcorestudio.com/services/ai-chatbot-development" target="_blank" rel="noopener noreferrer">TechCore Studio AI chatbot development</a> · <a href="https://techcorestudio.com/services/ai-agent-development" target="_blank" rel="noopener noreferrer">TechCore Studio AI agent development</a> · <a href="https://techcorestudio.com/services/answer-engine-optimization" target="_blank" rel="noopener noreferrer">TechCore Studio answer engine optimisation (AEO/GEO)</a></p>
     <p className="brand-note">A brand of CORETECH SOLUTIONS LTD</p>
    </article>
   </div>
  </section>
  <AiServices />
  <section className="band"><div className="section">
   <div className="section-head"><p className="eyebrow">Process</p><h2>From first call to supported launch</h2></div>
   <div className="process">{processSteps.map(([n,t,d])=><article key={n}><span className="number">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
  </div></section>
  <section className="section split">
   <div><p className="eyebrow">Company</p><h2>A limited company you can contact directly</h2></div>
   <div><p className="lead">{site.legalName} operates from {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postcode}. Call or WhatsApp {site.phoneDisplay}, or use our <Link href="/contact">contact form</Link>. Read <Link href="/about">about CoreTechSolution</Link> or see <Link href="/work">how we present our work</Link>.</p><p style={{marginTop:"1rem"}}><Link className="button secondary" href="/company-information">Company information</Link></p></div>
  </section>
 </main>
}
