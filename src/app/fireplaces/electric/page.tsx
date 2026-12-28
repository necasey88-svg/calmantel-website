import Link from "next/link";
import Image from "next/image";
import { electricFireplaces } from "@/lib/electric-fireplaces-data";
import ElectricBrandFilterGrid from "@/components/ElectricBrandFilterGrid";
import ConsultationCTA from "@/components/ConsultationCTA";
import InstantEstimateCTA from "@/components/InstantEstimateCTA";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/business-data";
import { collectionPageSchema, faqPageSchema } from "@/lib/schema";

export const metadata = {
  title: "Electric Fireplaces | California Mantel & Fireplace",
  description:
    "Modern Flames electric fireplaces — Orion Traditional, Orion Slim, Redstone, Landscape Pro, and Spectrum Slimline. No gas, no venting, stunning flame technology. We sell and install across California and Nevada.",
  alternates: { canonical: "/fireplaces/electric" },
};

const faqs = [
  {
    question: "How much heat does an electric fireplace produce?",
    answer:
      "Most built-in electric fireplaces provide supplemental zone heating — typically up to roughly 5,000 BTU on a standard 120V circuit (enough for a standard room of around 400 sq. ft.), with select hardwired 240V models delivering higher output. You can also run the flames with the heater completely off.",
  },
  {
    question: "Do electric fireplaces need venting or a chimney?",
    answer:
      "No. Electric fireplaces require zero venting, no chimney, and no gas line. They only need appropriate electrical power (120V plug-in or hardwired 120V/240V depending on the model) and framing that follows the manufacturer's clearance spec.",
  },
  {
    question: "Are electric fireplaces safe around kids, pets, and wall-mounted TVs?",
    answer:
      "Yes. Unlike gas or wood fireplaces, the viewing glass on an electric fireplace stays cool to the touch, and because there is no combustion exhaust, TV and mantel clearances are much more forgiving than with gas appliances (always verify the exact heater-vent clearance in the model's manual).",
  },
  {
    question: "What is the difference between a built-in electric fireplace and an electric insert?",
    answer:
      "A built-in electric fireplace (such as the Orion Slim or Landscape Pro) is framed into a wall during a remodel or new build. An electric insert (such as the Redstone or Orion Traditional) is sized to slide into an existing masonry or factory-built fireplace opening.",
  },
  {
    question: "How much electricity does an electric fireplace use?",
    answer:
      "Running the LED flame effect alone uses very little electricity — comparable to a few household light bulbs. Running the built-in fan heater draws power similar to a standard space heater (around 1,500 watts on 120V), so operating cost depends on your local utility rate and how often you run the heater.",
  },
  {
    question: "Can I pair an electric fireplace with a custom precast or wood mantel?",
    answer:
      "Yes. We regularly pair electric fireplaces with both precast concrete mantels and solid wood surrounds. Our team matches the firebox opening to the mantel profile so the finished wall looks built-in and architectural.",
  },
];

const pageUrl = `${SITE_URL}/fireplaces/electric`;

const pageSchema = collectionPageSchema({
  url: pageUrl,
  name: metadata.title,
  description: metadata.description,
  breadcrumbs: [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Fireplaces", url: `${SITE_URL}/fireplaces` },
    { name: "Electric Fireplaces", url: pageUrl },
  ],
  items: electricFireplaces.map((e) => ({
    name: e.name,
    url: `${SITE_URL}/fireplaces/electric/${e.slug}`,
    image: e.image,
  })),
});

const faqSchema = faqPageSchema(pageUrl, faqs.map((f) => ({ question: f.question, answer: f.answer })));

const whyElectric = [
  {
    icon: (
      <svg className="w-6 h-6 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "No Gas Line Required",
    body: "Plugs into a standard 120V or 240V outlet. Install anywhere — no permits, no gas plumber.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Any Room in the House",
    body: "Bedroom, office, condo, or commercial space — electric fireplaces go where gas can't.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Flame Without Heat",
    body: "Run the flame display year-round — with or without the heater. Perfect for warm California climates.",
  },
];

export default function ElectricFireplacesPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={faqSchema} />
      {/* Hero */}
      <section className="bg-[#F9F7F3] border-b border-[color:var(--sand-deep)] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-[color:var(--ink)]/55 mb-4">
            <Link href="/fireplaces" className="hover:text-[color:var(--accent)] transition-colors">Fireplaces</Link>
            <span className="mx-2">›</span>
            <span className="text-[color:var(--ink)]/80">Electric Fireplaces</span>
          </nav>
          <p className="text-[color:var(--accent)] uppercase tracking-[0.28em] text-sm font-medium mb-3">
            No Venting · Flexible · Modern
          </p>
          <h1
            className="text-5xl md:text-6xl font-medium tracking-tight leading-[1.04] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Electric Fireplaces
          </h1>
          <p className="text-[color:var(--ink)]/60 max-w-2xl leading-relaxed">
            Modern Flames produces the most realistic electric fireplaces on the market — powered
            by patented Heliovision® flame technology. No gas line, no venting, no combustion.
            Just stunning fire, anywhere you want it.
          </p>
        </div>
      </section>

      {/* Why electric strip */}
      <section className="bg-[#F9F7F3] border-b border-[color:var(--sand-deep)] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {whyElectric.map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-sm bg-[#EFE7DA] flex items-center justify-center">
                  {item.icon}
                </div>
                <p className="font-medium text-stone-800 text-sm">{item.title}</p>
                <p className="text-stone-500 text-xs leading-relaxed max-w-xs">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ElectricBrandFilterGrid fireplaces={electricFireplaces} />
      </section>

      {/* Buyer's guide */}
      <section className="bg-[#F9F7F3] border-y border-[color:var(--sand-deep)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[color:var(--accent)] uppercase tracking-[0.28em] text-xs font-medium mb-3">
            Buyer&apos;s Guide
          </p>
          <h2
            className="text-2xl md:text-3xl font-medium text-stone-900 mb-8"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            How to Choose an Electric Fireplace for Your Home
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-100">
              <Image
                src="/projects/audited-new-construction/02-28065-modern-flames-or52-multi-orion-52-multi-virtual-electric-firep.webp"
                alt="Modern Flames Orion 52 Multi electric fireplace in a white custom surround"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-100">
              <Image
                src="/brands/modern-flames/orion-traditional-2.png"
                alt="Modern Flames Orion Traditional electric fireplace in a brick surround"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium text-stone-900 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                Built-In Linear vs. Electric Insert
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                Framing a new feature wall or condo media wall? Look at slim built-in linear
                models like the{" "}
                <Link href="/fireplaces/electric/modern-flames-orion-slim" className="text-[color:var(--accent)] hover:underline">
                  Modern Flames Orion Slim
                </Link>
                ,{" "}
                <Link href="/fireplaces/electric/modern-flames-landscape-pro" className="text-[color:var(--accent)] hover:underline">
                  Landscape Pro
                </Link>
                , or{" "}
                <Link href="/fireplaces/electric/modern-flames-spectrum-slimline" className="text-[color:var(--accent)] hover:underline">
                  Spectrum Slimline
                </Link>
                . Upgrading an existing wood-burning firebox without running gas? Look at
                traditional-proportion electric inserts like the{" "}
                <Link href="/fireplaces/electric/modern-flames-redstone" className="text-[color:var(--accent)] hover:underline">
                  Modern Flames Redstone
                </Link>{" "}
                or{" "}
                <Link href="/fireplaces/electric/modern-flames-orion-traditional" className="text-[color:var(--accent)] hover:underline">
                  Orion Traditional
                </Link>
                .
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-stone-900 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                Heat Output &amp; Year-Round Use
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                Most residential electric fireplaces include a supplemental zone heater
                (commonly around 5,000 BTU on 120V, with higher output available on select
                240V-wired models) that comfortably takes the chill off a bedroom, office, or
                living room. Better yet, the flame effect runs independently of the heater —
                ideal for warm California evenings.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-stone-900 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                Zero Venting &amp; Flexible Placement
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                Because electric fireplaces produce no combustion byproducts, they require no
                chimney, no gas line, and no exterior vent pipe. That makes them a go-to
                solution for condos, high-rises, bedrooms, and interior walls where venting a
                gas fireplace is impractical.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-stone-900 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                Flame Technology &amp; Safety
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                Modern electric units have moved far past flat orange ribbons. Modern Flames&apos;
                Heliovision® virtual flame technology (in the Orion line) and multi-color LED
                ember beds create layered, realistic flames behind cool-to-touch glass — a
                practical advantage in homes with kids or pets, and when mounting a TV directly
                above the unit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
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
      </section>

      {/* Brand callout */}
      <section className="bg-stone-50 py-14 border-t border-stone-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[color:var(--accent)] uppercase tracking-[0.28em] text-xs font-medium mb-3">Authorized Dealer</p>
          <h2
            className="text-2xl md:text-3xl font-medium text-stone-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            We Are an Authorized Modern Flames Dealer
          </h2>
          <p className="text-stone-500 leading-relaxed mb-8 max-w-2xl mx-auto">
            California Mantel &amp; Fireplace sells and installs the full Modern Flames lineup across
            California and Nevada. Visit our showroom to see the Heliovision® flame in person —
            no photo or video does it justice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/estimate"
              className="inline-block bg-[color:var(--ink)] hover:bg-[color:var(--accent)] text-white px-8 py-3.5 rounded-sm font-medium transition-colors"
            >
              Request a Project Estimate
            </Link>
            <Link
              href="/booking"
              className="inline-block border border-[color:var(--accent)] text-[color:var(--accent)] hover:bg-[color:var(--accent)] hover:text-white px-8 py-3.5 rounded-sm font-medium transition-colors"
            >
              Visit a Showroom
            </Link>
          </div>
        </div>
      </section>

      <InstantEstimateCTA />
      <ConsultationCTA />
    </>
  );
}
