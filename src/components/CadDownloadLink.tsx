"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

type CadDownloadLinkProps = {
  /** Path to the CAD PDF, e.g. "/cad/bolte.pdf" */
  cadPdf: string;
  /** Product name used for the trade CTA's contact-form prefill and GA4 event. */
  productName: string;
};

// Renders the CAD drawing download link plus an adjacent trade CTA, so every
// place a CAD link appears also surfaces a path to a human sales rep for the
// designers/builders who are downloading drawings instead of requesting a quote.
export default function CadDownloadLink({ cadPdf, productName }: CadDownloadLinkProps) {
  return (
    <div className="mt-4">
      <a
        href={cadPdf}
        download
        className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-[color:var(--accent)] transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Download CAD Drawing (PDF)
      </a>
      <Link
        href={`/contact?topic=trade&product=${encodeURIComponent(productName)}#contact-form`}
        onClick={() => trackEvent("cad_trade_cta_click", { product_name: productName })}
        className="block mt-1.5 text-sm text-[color:var(--accent)] font-medium hover:text-[color:var(--accent-dark)] hover:underline transition-colors"
      >
        Designer or builder? Get trade pricing or talk to a rep →
      </Link>
    </div>
  );
}
