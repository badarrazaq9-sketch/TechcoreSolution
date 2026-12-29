import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

// BLOG RULE: This page is article listing only. The navbar/header and footer
// come from the global layout (src/app/layout.tsx) automatically, exactly
// once, the same as every other page. Never add them here.

export const metadata: Metadata = {
  title: "Blog: Custom Software, CRM and AI Automation Guides",
  description:
    "Practical, honest guides from CoreTechSolution Ltd on custom software costs, choosing a CRM, and starting AI automation, for businesses in the UK and USA.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    title: "CoreTechSolution Blog",
    description:
      "Practical, honest guides on custom software, CRM and AI automation for UK and USA businesses.",
    url: "/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <main className="blog-shell">
      <section className="blog-hero">
        <p className="eyebrow">CoreTechSolution blog</p>
        <h1>Honest guides before you spend</h1>
        <p className="lead">
          Custom software, CRM and AI automation explained plainly, with no
          invented results and no pressure. Written for business owners in the
          United Kingdom and the United States who want to understand the
          decision before signing anything.
        </p>
        <p className="blog-hero-links">
          Prefer to talk? <Link href="/contact">Contact us</Link> or start the{" "}
          <Link href="/questionnaire">project questionnaire</Link>. See also
          our <Link href="/services">services</Link>.
        </p>
      </section>

      <section className="blog-grid" aria-label="Blog articles">
        {blogPosts.map((post) => (
          <article className="blog-card" key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="blog-card-media">
              <Image
                src={post.image}
                alt={post.imageAlt}
                width={1600}
                height={1067}
                sizes="(max-width: 900px) 100vw, 33vw"
              />
            </Link>
            <div className="blog-card-body">
              <p className="blog-meta">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.date}>30 December 2026</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </p>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.description}</p>
              <Link className="blog-read" href={`/blog/${post.slug}`}>
                Read the guide
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="blog-cta">
        <div>
          <h2>Have a project in mind?</h2>
          <p>
            Tell us the outcome you need and any deadline. We scope in writing
            before asking for payment, and we will say plainly if a simpler
            route fits better.
          </p>
        </div>
        <div className="blog-cta-actions">
          <Link className="button" href="/questionnaire">
            Start the questionnaire
          </Link>
          <Link className="button secondary" href="/contact">
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
