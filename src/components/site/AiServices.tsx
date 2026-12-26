import Link from "next/link";

const aiServices = [
  {
    brand: "DezignLoop · United States",
    title: "AI Chatbot Development",
    text: "A website chatbot that answers common questions, captures enquiries and hands over to a person when it matters.",
    href: "https://www.dezignloop.com/services/ai-chatbot-development",
  },
  {
    brand: "DezignLoop · United States",
    title: "Answer Engine Optimisation (AEO/GEO)",
    text: "Content and structure that helps AI search tools understand and cite your business. No ranking is guaranteed.",
    href: "https://www.dezignloop.com/services/answer-engine-optimization-aeo-geo",
  },
  {
    brand: "TechCore Studio · United Kingdom",
    title: "AI Chatbot Development",
    text: "Lead capture and customer support chat for UK businesses, with human takeover built in.",
    href: "https://techcorestudio.com/services/ai-chatbot-development",
  },
  {
    brand: "TechCore Studio · United Kingdom",
    title: "AI Agent Development",
    text: "AI agents for CRM, email follow-up and repetitive work, with human approval where it matters.",
    href: "https://techcorestudio.com/services/ai-agent-development",
  },
  {
    brand: "TechCore Studio · United Kingdom",
    title: "Answer Engine Optimisation (AEO/GEO)",
    text: "Help AI answers name your business when buyers ask who to hire. No ranking is guaranteed.",
    href: "https://techcorestudio.com/services/answer-engine-optimization",
  },
];

export function AiServices() {
  return (
    <section className="section brands-section">
      <div className="section-head">
        <p className="eyebrow">AI services</p>
        <h2>AI chatbots, agents and AI-search visibility</h2>
        <p className="lead">
          Our brands now build the AI services businesses ask for first. Every project is
          quote-based with a written scope before payment.
        </p>
      </div>
      <div className="brand-grid">
        {aiServices.map((s) => (
          <article className="brand-card" key={s.href}>
            <p className="brand-market">{s.brand}</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <a className="brand-link" href={s.href} target="_blank" rel="noopener noreferrer">
              View {s.brand.split(" · ")[0]} {s.title} <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>
      <p style={{ marginTop: "1.5rem" }}>
        <Link className="button" href="/contact">Get a free quote</Link>{" "}
        <Link className="button secondary" href="/pricing">How pricing works</Link>
      </p>
    </section>
  );
}
