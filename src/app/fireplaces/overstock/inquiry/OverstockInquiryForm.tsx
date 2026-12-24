"use client";

import { useState } from "react";
import Link from "next/link";
import CommunicationPreference from "@/components/CommunicationPreference";
import { trackEvent, trackLeadConversion } from "@/lib/analytics";

const ACCESS_KEY = "b1598619-2b9b-4e72-b8da-64815d1f9037";

type OverstockInquiryFormProps = {
  product: string;
  location: string;
};

export default function OverstockInquiryForm({ product, location }: OverstockInquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    formData.set("access_key", ACCESS_KEY);
    formData.set("subject", `Overstock Fireplace Inquiry — ${product}`);
    formData.set("from_name", "California Mantel & Fireplace Website");
    formData.set("Overstock SKU", product);
    formData.set("Location", location);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const json = await res.json();
      if (json.success) {
        trackEvent("overstock_inquiry_submit", {
          overstock_sku: product,
          location,
          page_path: window.location.pathname,
        });
        trackLeadConversion({ lead_type: "overstock_inquiry", page_path: window.location.pathname });
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again or call us directly.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="mt-8 border border-[color:var(--sand-deep)] bg-white p-7 text-center sm:p-10">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-[color:var(--accent)]">
          Inquiry Received
        </p>
        <h2
          className="mt-3 text-3xl font-medium leading-tight text-[color:var(--ink)] sm:text-4xl"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Thank you for reaching out.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[color:var(--ink)]/58">
          Our team will review the selected overstock unit and follow up with current
          availability, condition, included components, and pricing.
        </p>
        <Link
          href="/fireplaces/overstock"
          className="mt-6 inline-block bg-[color:var(--ink)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[color:var(--accent)]"
        >
          Return to Overstock Fireplaces
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="overstock-name" className="mb-2 block text-sm font-medium text-[color:var(--ink)]">
          Name
        </label>
        <input
          id="overstock-name"
          type="text"
          name="name"
          autoComplete="name"
          required
          className="w-full border border-[color:var(--sand-deep)] bg-white px-4 py-3 text-[color:var(--ink)] outline-none transition-colors focus:border-[color:var(--accent)]"
        />
      </div>

      <div>
        <label htmlFor="overstock-email" className="mb-2 block text-sm font-medium text-[color:var(--ink)]">
          Email
        </label>
        <input
          id="overstock-email"
          type="email"
          name="email"
          autoComplete="email"
          required
          className="w-full border border-[color:var(--sand-deep)] bg-white px-4 py-3 text-[color:var(--ink)] outline-none transition-colors focus:border-[color:var(--accent)]"
        />
      </div>

      <CommunicationPreference includePhone />

      <div>
        <label htmlFor="overstock-message" className="mb-2 block text-sm font-medium text-[color:var(--ink)]">
          Message
        </label>
        <textarea
          id="overstock-message"
          name="message"
          rows={6}
          required
          defaultValue={`I'm interested in overstock unit ${product} at the ${location}. Please send availability and pricing information.`}
          className="w-full resize-y border border-[color:var(--sand-deep)] bg-white px-4 py-3 text-[color:var(--ink)] outline-none transition-colors focus:border-[color:var(--accent)]"
        />
      </div>

      {error && (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[color:var(--ink)] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[color:var(--accent)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {loading ? "Sending…" : "Submit Inquiry"}
      </button>
    </form>
  );
}
