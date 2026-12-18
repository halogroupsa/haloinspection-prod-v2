import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ArticleArchive } from "@/components/article-archive";
import { srcSetFor } from "@/components/image";
import { BUSINESS, SITE_URL } from "@/lib/content";
import { blogArchive, blogPosts, guidesForService, postAuthor, postUpdatedAt, type BlogPost } from "@/lib/blog-posts";
import { JsonLd } from "@/lib/seo";
import { PageHero } from "./page-templates";

const longDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

// Paragraphs may contain Markdown-style links: [anchor text](/path or https://...).
// Internal paths render as Next links so guides can point to service pages in context.
function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const [whole, label, href] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      href.startsWith("/") ? (
        <Link key={index} href={href}>{label}</Link>
      ) : (
        <a key={index} href={href}>{label}</a>
      ),
    );
    last = index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((part, i) => <Fragment key={i}>{part}</Fragment>)}</>;
}

export function BlogArchivePage({ page = 1 }: { page?: number }) {
  const articles = blogPosts.map((post) => {
    const src = `/images/${post.image}.webp`;
    return {
      href: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      date: post.publishedAt,
      image: { src, srcSet: srcSetFor(src), alt: post.imageAlt },
    };
  }).sort((left, right) => right.date.localeCompare(left.date));
  const title = page === 1 ? blogArchive.title : `${blogArchive.title} · Page ${page}`;

  return (
    <>
      <PageHero eyebrow="Inspection advice" title={title} text={blogArchive.description} breadcrumbs={[{ name: "Blog" }]} cta="" showReviews={false} />
      <div className="container">
        <ArticleArchive articles={articles} archivePage={page} />
      </div>
    </>
  );
}

export function BlogPostPage({ post }: { post: BlogPost }) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const updatedAt = postUpdatedAt(post);
  const author = postAuthor(post);
  const more = guidesForService(post.serviceLink.href, post.slug)
    .concat(blogPosts.filter((p) => p.slug !== post.slug && p.serviceLink.href !== post.serviceLink.href))
    .slice(0, 3);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: post.title,
            description: post.description,
            mainEntityOfPage: url,
            url,
            datePublished: post.publishedAt,
            dateModified: updatedAt,
            inLanguage: "en-AE",
            image: `${SITE_URL}/images/${post.image}.webp`,
            author: { "@type": "Person", name: author, worksFor: { "@id": `${SITE_URL}/#business` } },
            publisher: { "@id": `${SITE_URL}/#business` },
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@type": "Service", name: post.serviceLink.label, url: `${SITE_URL}${post.serviceLink.href}` },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
        ],
      }} />
      <PageHero
        eyebrow={post.eyebrow}
        title={post.title}
        text={post.description}
        image={post.image}
        imageAlt={post.imageAlt}
        breadcrumbs={[{ name: "Blog", href: "/blog" }, { name: post.title }]}
        cta=""
        showReviews={false}
      />
      <article className="section">
        <div className="container">
          <div className="legal-copy">
            <p>
              By {author}, {BUSINESS.name} · <time dateTime={post.publishedAt}>{longDate.format(new Date(post.publishedAt))}</time>
              {updatedAt !== post.publishedAt && (
                <> · Updated <time dateTime={updatedAt}>{longDate.format(new Date(updatedAt))}</time></>
              )}
            </p>
            {post.sections.map(({ heading, paragraphs }) => (
              <section key={heading}>
                <h2>{heading}</h2>
                {paragraphs.map((paragraph) => <p key={paragraph}><RichText text={paragraph} /></p>)}
              </section>
            ))}
            <p>See what Halo’s <Link href={post.serviceLink.href}>{post.serviceLink.label}</Link> can cover. For more context, read <a href={post.reference.href}>{post.reference.label}</a>.</p>
            {"relatedLink" in post && (
              <p>{post.relatedLink.intro} <a href={post.relatedLink.href}>{post.relatedLink.label}</a>.</p>
            )}
            {more.length > 0 && (
              <section className="guide-links">
                <h2>More inspection guides</h2>
                <ul>
                  {more.map((p) => (
                    <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
