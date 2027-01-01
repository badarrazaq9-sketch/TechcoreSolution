import Link from "next/link";
import ContactForm from "@/components/site/ContactForm";
import { pricingRanges, services, site } from "@/lib/site";

// Blog sales sections (2027-01-01, adapted from the DezignLoop blog
// presentation standard): every blog is a sales page, so the visitor always
// sees services, existing indicative pricing, and one schedule/quote form.
// Get quote buttons point at that same form (#schedule-form). No reviews
// section: CoreTechSolution publishes no client reviews/ratings (see
// /work and /portfolio), so none are invented here. Prices come only from
// pricingRanges in src/lib/site.ts, copied from the published /pricing page.

const aiServices = [
  {
    title: "AI Chatbot Development",
    summary: "A website chatbot that answers common questions, captures enquiries and hands over to a person when it matters.",
    href: "https://www.dezignloop.com/services/ai-chatbot-development",
    external: true,
  },
  {
    title: "AI Agent Development",
    summary: "AI agents for CRM, email follow-up and repetitive work, with human approval where it matters.",
    href: "https://techcorestudio.com/services/ai-agent-development",
    external: true,
  },
  {
    title: "Answer Engine Optimisation (AEO/GEO)",
    summary: "Content and structure that helps AI search tools understand and cite your business. No ranking is guaranteed.",
    href: "https://techcorestudio.com/services/answer-engine-optimization",
    external: true,
  },
];

export function BlogServicesSlider() {
  const cards = [
    ...services.map((s) => ({
      title: s.title,
      summary: s.summary,
      href: `/services/${s.slug}`,
      external: false,
    })),
    ...aiServices,
  ];
  return (
    <section className="blog-sales" aria-label="Our services">
      <div className="blog-sales-head">
        <div>
          <p className="eyebrow">Services</p>
          <h2>What we can build with you</h2>
        </div>
        <Link className="blog-read" href="/services">
          See more services
        </Link>
      </div>
      <div className="blog-slider">
        {cards.map((card) => (
          <article className="blog-slide card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.summary}</p>
            <div className="blog-slide-actions">
              <Link className="button button-small" href="#schedule-form">
                Get a quote
              </Link>
              {card.external ? (
                <a className="blog-read" href={card.href} target="_blank" rel="noopener noreferrer">
                  Explore
                </a>
              ) : (
                <Link className="blog-read" href={card.href}>
                  Explore
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BlogPricingSlider() {
  return (
    <section className="blog-sales" aria-label="Indicative pricing">
      <div className="blog-sales-head">
        <div>
          <p className="eyebrow">Pricing</p>
          <h2>Indicative price ranges</h2>
          <p className="blog-sales-note">
            Indicative only, to help you budget. Your final price is confirmed
            in a written proposal before any payment.{" "}
            <Link href="/pricing">How pricing works</Link>
          </p>
        </div>
        <Link className="blog-read" href="/pricing">
          See more pricing
        </Link>
      </div>
      <div className="blog-slider">
        {pricingRanges.map((range) => (
          <article className="blog-slide card" key={range.service}>
            <h3>{range.service}</h3>
            <p className="blog-price">{range.price}</p>
            <p>{range.structure}</p>
            <div className="blog-slide-actions">
              <Link className="button button-small" href="#schedule-form">
                Get a quote
              </Link>
              {range.href && (
                <Link className="blog-read" href={range.href}>
                  Explore
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BlogScheduleForm() {
  return (
    <section className="blog-schedule" id="schedule-form" aria-label="Schedule a call or get a quote">
      <div className="blog-schedule-copy">
        <p className="eyebrow">Schedule a call</p>
        <h2>Get a quote or book a conversation</h2>
        <p className="lead">
          Tell us the outcome you need and any deadline. We scope in writing
          before asking for payment, and we will say plainly if a simpler
          route fits better.
        </p>
        <p>
          Support hours: Monday to Friday, 9am to 6pm UK time. Email{" "}
          <a href={site.supportEmailHref}>{site.supportEmail}</a> or call or
          WhatsApp <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}</a>.
        </p>
        <p>
          Prefer guided questions? Start the{" "}
          <Link href="/questionnaire">project questionnaire</Link>.
        </p>
      </div>
      <ContactForm submitLabel="Request my quote" />
    </section>
  );
}
