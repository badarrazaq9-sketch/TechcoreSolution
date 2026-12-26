import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/SiteChrome";
import { services } from "@/lib/site";
import { AiServices } from "@/components/site/AiServices";
export const metadata: Metadata={title:"Services",description:"Web development, custom software, AI automation and maintenance services from CoreTechSolution Ltd.",alternates:{canonical:"/services"}};
export default function Services(){return <main className="page-shell">
 <PageIntro eyebrow="Services" title="Services with defined deliverables."><p>Each engagement is scoped in writing. The pages below explain typical deliverables, while your proposal confirms exactly what is included for your project.</p></PageIntro>
 <div className="grid">{services.map((s,i)=><article className="card" key={s.slug}><span className="number">0{i+1}</span><h2 style={{fontSize:"2rem"}}>{s.title}</h2><p>{s.summary}</p><ul className="checklist">{s.deliverables.slice(0,3).map(d=><li key={d}>{d}</li>)}</ul><Link href={`/services/${s.slug}`}>View {s.title.toLowerCase()} details</Link></article>)}</div>
 <AiServices />
 <section className="notice" style={{marginTop:"3rem"}}><h2>Not sure which service fits?</h2><p>Compare <Link href="/pricing">how pricing works</Link>, see <Link href="/work">how we present our work</Link>, answer the <Link href="/questionnaire">project questionnaire</Link> so we can scope the right service, or <Link href="/contact">contact CoreTechSolution</Link> with the outcome you need. Existing clients can also use the <Link href="/complaint">complaint form</Link> or <Link href="/refund-request">refund request form</Link>.</p></section>
</main>}
