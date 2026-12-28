import { Fragment } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { insightPosts, getInsightPost, getInsightPostJsonLd } from "@/lib/insights-data";
import ConsultationCTA from "@/components/ConsultationCTA";
import JsonLd from "@/components/JsonLd";

// Article body text is plain data (see insights-data.ts), but supports simple
// [link text](/path) markdown so posts can link to product/showroom pages
// without every InsightPost body needing to be JSX. Absolute [text](https://...)
// links (e.g. citations to external sources like the EPA or an air district)
// render as external links that open in a new tab; relative /path links use
// Next's Link for client-side navigation.
function renderBodyWithLinks(body: string) {
  const parts = body.split(/(\[[^\]]+\]\((?:\/[^)]+|https?:\/\/[^)]+)\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\((\/[^)]+|https?:\/\/[^)]+)\)$/);
    if (!match) return <Fragment key={i}>{part}</Fragment>;
    const [, text, href] = match;
    if (href.startsWith("http")) {
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[color:var(--accent-dark)] underline"
        >
          {text}
        </a>
      );
    }
    return (
      <Link key={i} href={href} className="text-[color:var(--accent-dark)] underline">
        {text}
      </Link>
    );
  });
}

export function generateStaticParams() {
  return insightPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsightPost(slug);
  if (!post) return {};
  return {
    title: `${post.title}`,
    description: post.excerpt,
    alternates: { canonical: `/insights/${post.slug}` },
  };
}

export default async function InsightPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsightPost(slug);
  if (!post) notFound();

  const otherPosts = insightPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const jsonLdSchemas = getInsightPostJsonLd(post.slug);

  return (
    <>
      {jsonLdSchemas?.map((schema, i) => (
        <JsonLd key={i} data={schema} />
      ))}
      {/* Hero */}
      <section className="bg-[#F9F7F3] border-b border-[color:var(--sand-deep)] py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-[color:var(--ink)]/55 mb-4">
            <Link href="/insights" className="hover:text-[color:var(--accent)] transition-colors">Insights</Link>
            <span className="mx-2">›</span>
            <span className="text-[color:var(--ink)]/80">{post.category}</span>
          </nav>
          <span className="inline-block bg-[#EFE7DA] text-[color:var(--accent)] text-xs font-medium rounded-sm px-3 py-0.5 mb-4">
            {post.category}
          </span>
          <h1
            className="text-3xl md:text-4xl font-medium mb-4 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-[color:var(--ink)]/55 text-sm">
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.author}</span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-stone prose-lg max-w-none">
          {post.content.map((block, i) => (
            <div key={i} className="mb-6">
              {block.heading && (
                <h2
                  className="text-xl font-medium text-stone-900 mb-3 mt-8"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {block.heading}
                </h2>
              )}
              {block.image && (
                <div className="relative w-full aspect-[16/10] rounded-sm overflow-hidden not-prose my-6">
                  <Image
                    src={block.image.src}
                    alt={block.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>
              )}
              {block.body && (
                <p className="text-stone-600 leading-relaxed">{renderBodyWithLinks(block.body)}</p>
              )}
              {block.cta && (
                <div className="not-prose border border-[color:var(--sand-deep)] bg-[#F9F7F3] p-6 sm:p-8">
                  {block.cta.heading && (
                    <h3
                      className="text-xl font-medium text-stone-900 mb-2"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {block.cta.heading}
                    </h3>
                  )}
                  {block.cta.text && (
                    <p className="text-stone-600 leading-relaxed mb-5">{block.cta.text}</p>
                  )}
                  <div className="flex flex-col sm:flex-row gap-3">
                    {block.cta.buttons.map((button) => (
                      <Link
                        key={button.href + button.label}
                        href={button.href}
                        className={
                          button.variant === "primary"
                            ? "bg-[color:var(--ink)] hover:bg-[color:var(--accent)] text-white px-7 py-3 text-sm font-medium text-center"
                            : "border border-[color:var(--ink)]/25 text-[color:var(--ink)] hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] px-7 py-3 text-sm font-medium text-center"
                        }
                      >
                        {button.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {block.gallery && (
                <div className="not-prose">
                  {block.gallery.heading && (
                    <h3
                      className="text-xl font-medium text-stone-900 mb-4"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {block.gallery.heading}
                    </h3>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {block.gallery.images.map((image) => (
                      <div key={image.src}>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, 33vw"
                            className="object-cover"
                          />
                        </div>
                        <p className="mt-2 text-xs text-[color:var(--ink)]/60">{image.caption}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {block.list && (
                <div className="not-prose">
                  {block.list.heading && (
                    <h3
                      className="text-xl font-medium text-stone-900 mb-3"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {block.list.heading}
                    </h3>
                  )}
                  <ul className="list-disc pl-5 space-y-2 text-stone-600 leading-relaxed">
                    {block.list.items.map((item, idx) => (
                      <li key={idx}>{renderBodyWithLinks(item)}</li>
                    ))}
                  </ul>
                </div>
              )}
              {block.table && (
                <div className="not-prose overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-stone-300">
                        {block.table.headers.map((header, idx) => (
                          <th
                            key={idx}
                            className="text-left font-medium text-stone-900 py-2 pr-4"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.table.rows.map((row, rowIdx) => (
                        <tr key={rowIdx} className="border-b border-stone-200">
                          {row.map((cell, cellIdx) => (
                            <td key={cellIdx} className="text-stone-600 py-2 pr-4 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Author strip */}
        <div className="mt-12 pt-8 border-t border-stone-200 flex items-center gap-4">
          <div className="w-10 h-10 rounded-sm bg-[#EFE7DA] flex items-center justify-center text-[color:var(--accent)] font-medium text-sm flex-shrink-0">
            {post.author.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-stone-900">{post.author}</p>
            <p className="text-xs text-[color:var(--ink)]/55">California Mantel &amp; Fireplace</p>
          </div>
          <span className="ml-auto text-xs text-[color:var(--ink)]/55">{post.date}</span>
        </div>
      </section>

      {/* More articles */}
      {otherPosts.length > 0 && (
        <section className="bg-stone-50 border-t border-stone-100 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              className="text-xl font-medium text-stone-900 mb-8"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              More from Our Blog
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/insights/${p.slug}`}
                  className="group border border-stone-200 rounded-sm p-5 bg-white hover:border-[color:var(--accent)] hover:shadow-sm transition-all block"
                >
                  <span className="text-xs font-medium bg-[#EFE7DA] text-[color:var(--accent)] rounded-sm px-2.5 py-0.5 mb-3 inline-block">
                    {p.category}
                  </span>
                  <h3
                    className="text-base font-medium text-stone-900 leading-snug group-hover:text-[color:var(--accent)] transition-colors mb-2"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-[color:var(--ink)]/55 text-xs">{p.date}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationCTA />
    </>
  );
}
