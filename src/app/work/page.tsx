import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/SiteChrome";
export const metadata: Metadata={title:"Work",description:"How CoreTechSolution Ltd presents project experience honestly, without invented clients or results.",alternates:{canonical:"/work"}};
const examples=[
 ["Business website rebuild","A clearer service structure, faster pages, working enquiry forms and Search Console foundations.","/services/web-development","Explore web development"],
 ["Operations dashboard","A role based internal system replacing spreadsheet tracking with auditable workflows.","/services/custom-software","Explore custom software"],
 ["Automation workflow","Enquiry routing, document handling and reporting automation with human review points.","/services/ai-automation","Explore AI and business automation"],
 ["Ongoing website support","Updates, monitoring, small improvements and technical help after launch, with a clear activity summary.","/services/maintenance-support","Explore maintenance and support"],
];
export default function Work(){return <main className="page-shell">
 <PageIntro eyebrow="Work" title="Capability shown honestly."><p>We do not publish client names, logos, ratings or results without permission and evidence. The examples below describe the type of work we scope and deliver; references can be discussed during a qualified enquiry where confidentiality allows.</p></PageIntro>
 <div className="grid">{examples.map(([t,d,href,label],i)=><article className="card" key={t}><span className="number">Example 0{i+1}</span><h2 style={{fontSize:"2rem"}}>{t}</h2><p>{d}</p><Link href={href}>{label}</Link></article>)}</div>
 <section className="notice" style={{marginTop:"3rem"}}><h2>Need evidence for procurement?</h2><p>Ask us what can be shared for your sector and project type. We will distinguish live work, samples and concepts clearly.</p><p><Link className="button" href="/contact">Ask about relevant experience</Link></p><p style={{marginTop:"1rem"}}>See <Link href="/services">all CoreTechSolution services</Link> and <Link href="/pricing">how pricing works</Link>, or answer the <Link href="/questionnaire">project questionnaire</Link> to describe the outcome you need.</p></section>
</main>}
