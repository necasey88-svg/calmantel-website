import Link from "next/link";
import Image from "next/image";
import { gasInserts } from "@/lib/gas-inserts-data";
import InstantEstimateCTA from "@/components/InstantEstimateCTA";
import PricingCTA from "@/components/PricingCTA";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/business-data";
import { collectionPageSchema, faqPageSchema } from "@/lib/schema";

export const metadata = {
  title: "Gas Fireplace Inserts | California Mantel & Fireplace",
  description:
    "Convert your wood-burning fireplace to efficient gas with a Heat & Glo, Mendota, or Napoleon gas insert. We sell and install across California and Nevada.",
  alternates: { canonical: "/fireplaces/gas-inserts" },
};

const planningDetails = [
  "Firebox dimensions and chimney path",
  "Insert face, surround, and finish color",
  "Remote, wall switch, or app control",
  "Mantel, hearth, and stone coordination",
];

const costFactors = [
  {
    title: "Insert tier and size",
    body: "Larger viewing areas, higher BTU ratings, and premium flame/log packages sit at different equipment tiers than entry models.",
  },
  {
    title: "Chimney liner and venting",
    body: "Direct-vent inserts need a dual-liner run up the existing flue — taller chimneys or offset flues add length and labor.",
  },
  {
    title: "Gas line and electrical access",
    body: "A gas stub and 110V power already at the firebox keeps hookup simple; running new lines adds trade scope.",
  },
  {
    title: "Surround, trim & mantel updates",
    body: "Standard backing plates cover the gap cleanly; a custom surround, hearth stone, or new mantel changes the finish scope.",
  },
  {
    title: "Permits and local inspection",
    body: "Most California and Nevada jurisdictions require a mechanical/gas permit and final inspection as part of a turnkey install.",
  },
];

// Matches the "Five Measurements You Need" section (and HowToStep schema) in the
// how-to-choose-a-gas-fireplace-insert guide this links to — keep these two in sync.
const measurementChecklist = [
  { label: "Front Width", body: "measured across the widest point at the front opening" },
  { label: "Rear Width", body: "measured across the back wall — most fireboxes taper inward, so this is smaller" },
  { label: "Opening Height", body: "measured from the hearth floor to the top of the opening at center" },
  { label: "Firebox Depth", body: "measured from the front face straight back to the rear wall" },
  { label: "Hearth Depth", body: "measured from the front of the fireplace opening outward to the edge of the hearth" },
];

const faqs = [
  {
    question: "What determines the total installed cost of a gas fireplace insert?",
    answer:
      "Turnkey cost depends on five factors: the insert model and size tier, chimney height and direct-vent liner length, whether gas and electrical lines already reach the firebox, any surround or mantel finish upgrades, and local permit/inspection requirements.",
  },
  {
    question: "What five measurements do I need before shopping for a gas insert?",
    answer:
      "Measure your front width, rear width, opening height, firebox depth, and hearth depth. Because masonry fireboxes taper toward the back, the rear width (which is typically smaller than the front width) often determines which insert size will fit.",
  },
  {
    question: "What is the difference between a gas fireplace insert and a built-in gas fireplace?",
    answer:
      "A gas insert slides into an existing masonry or factory-built firebox and vents through the existing chimney. A built-in (zero-clearance) gas fireplace is framed directly into a wall during new construction or a remodel, with its own direct-vent piping and no existing opening required.",
  },
  {
    question: "Do you install both the gas insert and the mantel surround?",
    answer:
      "Yes. California Mantel & Fireplace manufactures precast concrete and solid wood mantels in-house in California and installs both the gas insert and the surround with our own licensed, factory-trained crews across California and Nevada.",
  },
];

const pageUrl = `${SITE_URL}/fireplaces/gas-inserts`;

const pageSchema = collectionPageSchema({
  url: pageUrl,
  name: metadata.title,
  description: metadata.description,
  breadcrumbs: [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Fireplaces", url: `${SITE_URL}/fireplaces` },
    { name: "Gas Inserts", url: pageUrl },
  ],
  items: gasInserts.map((g) => ({ name: g.name, url: `${SITE_URL}/fireplaces/gas-inserts/${g.slug}`, image: g.image })),
});

const faqSchema = faqPageSchema(pageUrl, faqs.map((f) => ({ question: f.question, answer: f.answer })));

export default function GasInsertsPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={faqSchema} />
      <section className="bg-[#F9F7F3] border-b border-[color:var(--sand-deep)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <nav className="text-sm text-[color:var(--ink)]/55 mb-8">
            <Link href="/fireplaces" className="hover:text-[color:var(--accent)] transition-colors">
              Fireplaces
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[color:var(--ink)]/80">Gas Inserts</span>
          </nav>
          <div>
            <div>
              <p className="text-[color:var(--accent)] uppercase tracking-[0.28em] text-sm font-medium mb-3">
                Efficient · Clean · Beautiful
              </p>
              <h1
                className="text-5xl md:text-6xl font-medium tracking-tight leading-[1.04] mb-5"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Gas Fireplace Inserts
              </h1>
              <p className="text-[color:var(--ink)]/60 max-w-2xl leading-relaxed mb-8">
                Convert an existing wood-burning fireplace into a sealed, high-efficiency
                gas fire with the face, surround, mantel, and hearth planned as a complete room feature.
              </p>
              <div className="grid grid-cols-2 gap-4 border-y border-[color:var(--sand-deep)] py-6">
                {[
                  ["Existing opening", "No full rebuild required"],
                  ["Finished focal point", "Insert and surround selected together"],
                ].map(([label, body]) => (
                  <div key={label}>
                    <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--accent)] mb-2">
                      {label}
                    </p>
                    <p className="text-sm text-[color:var(--ink)]/60 leading-relaxed">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F9F7F3] border-y border-[color:var(--sand-deep)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
            {[
              { step: "01", title: "Fits Your Existing Firebox", body: "Most inserts slide into your current masonry or zero-clearance firebox." },
              { step: "02", title: "Vents Through Your Chimney", body: "A stainless liner runs up your existing flue. Direct vent keeps combustion air sealed." },
              { step: "03", title: "One Button. Instant Fire.", body: "Modern ignition means reliable starts from a remote, wall switch, or app." },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center">
                <p
                  className="text-4xl font-medium text-[color:var(--accent)] mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.step}
                </p>
                <h3
                  className="text-lg font-medium text-[color:var(--ink)] mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[color:var(--ink)]/55 leading-relaxed max-w-xs">{item.body}</p>
              </div>
            ))}
          </div>

          {/* Guide callout + cross-link to built-in gas fireplaces */}
          <div className="mt-10 border border-[color:var(--sand-deep)] bg-white p-6 sm:p-7">
            <p className="text-stone-600 text-sm leading-relaxed">
              Not sure which size or BTU fits your firebox? Read our{" "}
              <Link
                href="/insights/how-to-choose-a-gas-fireplace-insert"
                className="text-[color:var(--accent)] hover:underline font-medium"
              >
                Gas Fireplace Insert Buying Guide
              </Link>{" "}
              for the five measurements you need.
            </p>
            <p className="text-stone-500 text-sm leading-relaxed mt-3">
              Framing a brand-new fireplace instead of converting an existing one? See our{" "}
              <Link href="/fireplaces/gas" className="text-[color:var(--accent)] hover:underline font-medium">
                built-in gas fireplaces
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2
          className="text-xl font-medium text-stone-900 mb-2 text-center"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          How Gas Inserts Work
        </h2>
        <p className="text-stone-500 text-sm text-center mb-6">
          A quick overview of what a gas insert is and how it converts your wood-burning fireplace.
        </p>
        <div className="rounded-sm overflow-hidden shadow-lg bg-stone-900">
          <video
            controls
            preload="metadata"
            poster=""
            className="w-full"
          >
            <source src="/videos/hng-inserts-education.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="bg-[#F9F7F3] border-y border-[color:var(--sand-deep)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div>
              <p className="text-[color:var(--accent)] uppercase tracking-[0.28em] text-xs font-medium mb-3">
                Planned Details
              </p>
              <h2
                className="text-3xl md:text-4xl font-medium text-[color:var(--ink)] mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                We help the technical parts disappear into the design.
              </h2>
              <p className="text-[color:var(--ink)]/60 leading-relaxed mb-7">
                The right insert has to fit, vent correctly, and look intentional once the trim and finish
                materials are installed.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {planningDetails.map((detail) => (
                  <div key={detail} className="border border-[color:var(--sand-deep)] bg-white px-4 py-3 text-sm text-[color:var(--ink)]/70">
                    {detail}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2
          className="text-2xl font-medium text-stone-900 mb-10"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Choose Your Insert
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {gasInserts.map((insert) => (
            <Link
              key={insert.slug}
              href={`/fireplaces/gas-inserts/${insert.slug}`}
              className="group border border-stone-200 rounded-sm overflow-hidden hover:border-[color:var(--accent)] hover:shadow-lg transition-all"
            >
              <div className="relative h-52 bg-stone-100 overflow-hidden">
                <Image
                  src={insert.image}
                  alt={insert.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-white/90 text-stone-700 text-xs font-medium px-2.5 py-1 rounded-sm border border-stone-200">
                  {insert.brand}
                </span>
              </div>

              <div className="p-6">
                <h3
                  className="text-lg font-medium text-stone-900 mb-1 group-hover:text-[color:var(--accent)] transition-colors"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {insert.name}
                </h3>
                <p className="text-xs text-[color:var(--accent)] font-medium mb-3">{insert.tagline}</p>
                <p className="text-stone-500 text-sm leading-relaxed line-clamp-2 mb-4">
                  {insert.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {insert.variants.map((v) => (
                    <span
                      key={v.name}
                      className="bg-stone-100 text-stone-600 text-xs px-2.5 py-1 rounded-sm"
                    >
                      {v.viewingWidth}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-[color:var(--ink)]/55">
                    Starting at <span className="text-stone-700 font-medium">{insert.startingPrice}</span>
                  </span>
                  <span className="text-[color:var(--accent)] text-sm font-medium group-hover:underline">
                    View details
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* What affects cost (condensed) */}
      <section className="bg-[#F9F7F3] border-y border-[color:var(--sand-deep)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl font-medium text-stone-900 mb-2"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What Affects Gas Fireplace Insert Cost?
          </h2>
          <p className="text-stone-500 text-sm leading-relaxed mb-8 max-w-2xl">
            Every existing fireplace, chimney, and gas run is different, so a turnkey install is
            quoted to the home. Five factors drive the total project cost — read the{" "}
            <Link
              href="/insights/how-to-choose-a-gas-fireplace-insert"
              className="text-[color:var(--accent)] hover:underline"
            >
              full buying guide
            </Link>{" "}
            for the complete breakdown.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {costFactors.map((f, i) => (
              <div key={f.title} className="border border-[color:var(--sand-deep)] bg-white p-5">
                <p className="text-[color:var(--accent)] text-sm font-medium tracking-[0.18em] mb-2">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="text-sm font-medium text-stone-900 mb-2">{f.title}</h3>
                <p className="text-xs text-stone-500 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to measure your firebox */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              className="text-2xl font-medium text-stone-900 mb-2"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              How to Measure Your Firebox
            </h2>
            <p className="text-stone-500 text-sm leading-relaxed mb-6 max-w-xl">
              Take these five measurements before you shop — the{" "}
              <Link
                href="/insights/how-to-choose-a-gas-fireplace-insert"
                className="text-[color:var(--accent)] hover:underline"
              >
                full buying guide
              </Link>{" "}
              includes a measurement diagram.
            </p>
            <ol className="space-y-4">
              {measurementChecklist.map((m, i) => (
                <li key={m.label} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-sm bg-[#EFE7DA] flex-shrink-0 flex items-center justify-center text-xs font-medium text-[color:var(--accent)] mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-sm text-stone-600">
                    <strong className="text-stone-900 font-medium">{m.label}</strong> ({m.body})
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-100">
            <Image
              src="/insights/how-to-choose-a-gas-fireplace-insert/measure-firebox.webp"
              alt="A homeowner crouching near a traditional masonry fireplace opening with a tape measure extended across the firebox width"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-stone-50 border-y border-stone-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl font-medium text-stone-900 mb-8"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((item) => (
              <div key={item.question}>
                <h3 className="text-base font-medium text-stone-900 mb-1.5">{item.question}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-2xl md:text-3xl font-medium text-stone-900 mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Not sure which size fits your fireplace?
              </h2>
              <p className="text-stone-500 leading-relaxed mb-4">
                Every wood-burning fireplace is different. Our team measures your existing firebox
                opening and recommends the right insert size and model during your consultation.
              </p>
              <p className="text-stone-500 leading-relaxed">
                We sell and install gas inserts throughout California and Nevada, including
                Reno and Lake Tahoe.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <Link
                href="/booking"
                className="flex items-center gap-4 bg-white border border-stone-200 rounded-sm p-5 hover:border-[color:var(--accent)] hover:shadow-sm transition-all group"
              >
                <div className="w-12 h-12 bg-[#EFE7DA] rounded-sm flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-stone-900 group-hover:text-[color:var(--accent)] transition-colors">Book a Showroom Consultation</p>
                  <p className="text-sm text-stone-500">See inserts in person at our Anaheim, Dublin, or Sacramento showroom</p>
                </div>
              </Link>
              <Link
                href="/estimate"
                className="flex items-center gap-4 bg-white border border-stone-200 rounded-sm p-5 hover:border-[color:var(--accent)] hover:shadow-sm transition-all group"
              >
                <div className="w-12 h-12 bg-[#EFE7DA] rounded-sm flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-stone-900 group-hover:text-[color:var(--accent)] transition-colors">Request a Project Estimate</p>
                  <p className="text-sm text-stone-500">Tell us about your fireplace and we will get back to you within one business day</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <InstantEstimateCTA />
      <PricingCTA />
    </>
  );
}
