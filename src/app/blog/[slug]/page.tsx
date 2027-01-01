import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost, relatedBlogPosts, type BlogSegment } from "@/lib/blog";
import { site } from "@/lib/site";
import { BlogPricingSlider, BlogScheduleForm, BlogServicesSlider } from "@/components/site/BlogSalesSections";

// BLOG RULE: A new blog post is ONLY a new entry in src/lib/blog.ts (article
// content + hero image). This template renders the article; the navbar/header
// above and the footer below come from the global layout
// (src/app/layout.tsx) automatically, exactly once, the same as the rest of
// the website. Never add a header or footer to a blog page.

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      images: [{ url: post.image, width: 1600, height: 1067, alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

function headingId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function renderSegment(segment: BlogSegment, index: number) {
  if (typeof segment === "string") return <span key={index}>{segment}</span>;
  const external = segment.href.startsWith("http");
  return external ? (
    <a key={index} href={segment.href} target="_blank" rel="noopener noreferrer">
      {segment.text}
    </a>
  ) : (
    <Link key={index} href={segment.href}>
      {segment.text}
    </Link>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const related = relatedBlogPosts(slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: site.legalName, url: site.url },
    publisher: { "@type": "Organization", name: site.legalName, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <main className="blog-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article className="blog-article">
        <nav className="blog-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog">Blog</Link>
          <span aria-hidden="true">/</span>
          <span>{post.category}</span>
        </nav>

        <header className="blog-article-head">
          <p className="eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="lead">{post.description}</p>
          <p className="blog-meta">
            <span>CoreTechSolution Ltd</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>30 December 2026</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </p>
          <p className="blog-head-actions">
            <Link className="button" href="#schedule-form">Get a quote</Link>
            <Link className="button secondary" href="/services">Explore our services</Link>
          </p>
        </header>

        <figure className="blog-hero-photo">
          <Image
            src={post.image}
            alt={post.imageAlt}
            width={1600}
            height={1067}
            sizes="(max-width: 1100px) 100vw, 1060px"
            priority
          />
        </figure>

        <div className="blog-layout">
        <nav className="blog-toc" aria-label="Contents">
          <h2>Contents</h2>
          <ol>
            {post.sections.map((section) => (
              <li key={section.heading}>
                <a href={`#${headingId(section.heading)}`}>{section.heading}</a>
              </li>
            ))}
          </ol>
          <Link className="button button-small" href="#schedule-form">Get a quote</Link>
        </nav>
        <div className="blog-main">
        <aside className="blog-takeaways" aria-label="Key takeaways">
          <h2>Key takeaways</h2>
          <ul>
            {post.takeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>

        <div className="blog-body">
          {post.sections.map((section) => (
            <section key={section.heading} id={headingId(section.heading)}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph.map(renderSegment)}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        </div>
        </div>
      </article>

      <BlogServicesSlider />
      <BlogPricingSlider />

      <section className="blog-related" aria-label="Related articles">
        <div className="blog-related-head">
          <p className="eyebrow">Keep reading</p>
          <h2>Related guides</h2>
        </div>
        <div className="blog-slider">
          {related.map((item) => (
            <article className="blog-card blog-slide" key={item.slug}>
              <Link href={`/blog/${item.slug}`} className="blog-card-media">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={1600}
                  height={1067}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </Link>
              <div className="blog-card-body">
                <p className="blog-meta">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.readingTime}</span>
                </p>
                <h3>
                  <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                </h3>
                <p>{item.description}</p>
                <Link className="blog-read" href={`/blog/${item.slug}`}>
                  Read the guide
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="blog-back">
          <Link href="/blog">Back to all blog articles</Link>
        </p>
      </section>

      <BlogScheduleForm />
    </main>
  );
}
