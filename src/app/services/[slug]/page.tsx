import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/site/SiteChrome";
import { processSteps, services, site } from "@/lib/site";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const service=services.find(s=>s.slug===slug);
 return service?{title:service.title,description:service.summary,alternates:{canonical:`/services/${slug}`}}:{};
}
export default async function ServicePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const service=services.find(s=>s.slug===slug); if(!service) notFound();
 const schema={"@context":"https://schema.org","@type":"Service",name:service.title,description:service.summary,provider:{"@type":"ProfessionalService",name:site.legalName,url:site.url},areaServed:["GB","US"]};
 return <main className="page-shell">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />
  <PageIntro eyebrow="Service" title={service.title}><p>{service.summary}</p></PageIntro>
  <section className="split"><div><h2>Typical deliverables</h2><p className="lead" style={{marginTop:"1rem"}}>Your written proposal is the controlling scope. It will confirm deliverables, exclusions, timeline, milestones and acceptance criteria.</p></div>
  <ul className="checklist">{service.deliverables.map(d=><li key={d}>{d}</li>)}</ul></section>
  <section style={{marginTop:"4rem"}}><h2>Delivery process</h2><div className="process" style={{marginTop:"2rem"}}>{processSteps.map(([n,t,d])=><article key={n}><span className="number">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
  <section className="notice" style={{marginTop:"4rem"}}><h2>Request a scoped quote</h2><p>Tell us the outcome you need and any deadline. We will confirm whether we can help before asking for payment.</p><p><Link className="button" href="/contact">Contact CoreTechSolution</Link></p></section>
 </main>
}
