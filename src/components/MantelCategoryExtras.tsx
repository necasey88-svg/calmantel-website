import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import type { MantelCategoryContent } from "@/lib/mantel-category-content";

// Same `[text](/path)` inline-link convention used in src/lib/insights-data.ts —
// kept as a small local copy here since this component renders a different
// (non-prose, grid-based) layout.
function renderTextWithLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\((?:\/[^)]+|https?:\/\/[^)]+)\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\((\/[^)]+|https?:\/\/[^)]+)\)$/);
    if (!match) return <Fragment key={i}>{part}</Fragment>;
    const [, linkText, href] = match;
    if (href.startsWith("http")) {
      return (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-[color:var(--accent-dark)] underline">
          {linkText}
        </a>
      );
    }
    return (
      <Link key={i} href={href} className="text-[color:var(--accent-dark)] underline">
        {linkText}
      </Link>
    );
  });
}

export function MantelCategoryIntro({ content }: { content: MantelCategoryContent }) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="space-y-5 text-stone-600 leading-relaxed">
        {content.introParagraphs.map((paragraph, i) => (
          <p key={i}>{renderTextWithLinks(paragraph)}</p>
        ))}
      </div>

      {content.gallery.length > 0 && (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {content.gallery.map((image) => (
            <div key={image.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-[color:var(--ink)]/60">{image.caption}</p>
            </div>
          ))}
        </div>
      )}

      {content.sections.length > 0 && (
        <div className="mt-14 space-y-10">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h2
                className="text-2xl font-medium text-stone-900 mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {section.heading}
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i}>{renderTextWithLinks(paragraph)}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function MantelCategoryFaq({ content }: { content: MantelCategoryContent }) {
  if (content.faq.length === 0) return null;

  return (
    <section className="bg-stone-50 border-t border-stone-100 py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="text-2xl font-medium text-stone-900 mb-8"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Frequently Asked Questions
        </h2>
        <div className="space-y-8">
          {content.faq.map((item) => (
            <div key={item.question}>
              <h3
                className="text-lg font-medium text-stone-900 mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {item.question}
              </h3>
              <p className="text-stone-600 leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
