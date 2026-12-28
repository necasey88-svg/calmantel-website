import Link from "next/link";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import InstantEstimateCTA from "@/components/InstantEstimateCTA";
import EditorialPageHero from "@/components/EditorialPageHero";
import { SITE_URL } from "@/lib/business-data";
import { collectionPageSchema, faqPageSchema } from "@/lib/schema";

export const metadata = {
  title: "Built-In Gas Fireplaces for California Homes | California Mantel",
  description:
    "Explore built-in direct-vent gas fireplaces — linear, traditional, see-through, and multi-sided models from Heat & Glo, Ortal, Mendota, Napoleon, Flare, Heatilator, and Stellar. Installed across California and Nevada since 1987.",
  alternates: { canonical: "/fireplaces/gas" },
  openGraph: {
    images: ["/projects/audited-new-construction/11-flare-front-facing-60.webp"],
  },
};

const styles = [
  {
    title: "Linear & Modern Front-Facing",
    image: "/projects/audited-new-construction/11-flare-front-facing-60.webp",
    alt: "Flare 60-inch front-facing linear gas fireplace installed in a clean modern wall",
    body: (
      <>
        Wide, low-profile fireboxes designed for contemporary and transitional rooms. Pair a
        linear flame with glass media, driftwood logs, or clean frameless trim that lets tile,
        plaster, or a <Link href="/mantels/contemporary" className="text-[color:var(--accent)] hover:underline">contemporary precast mantel</Link> carry the wall.
        Popular lines include <Link href="/fireplaces/flare" className="text-[color:var(--accent)] hover:underline">Flare Fireplaces</Link>,{" "}
        <Link href="/fireplaces/ortal" className="text-[color:var(--accent)] hover:underline">Ortal</Link>,{" "}
        <Link href="/fireplaces/heat-and-glo" className="text-[color:var(--accent)] hover:underline">Heat &amp; Glo</Link> (Mezzo, Cosmo,
        Primo), and <Link href="/fireplaces/napoleon" className="text-[color:var(--accent)] hover:underline">Napoleon</Link>.
      </>
    ),
  },
  {
    title: "Traditional Front-Facing",
    image:
      "/projects/audited-new-construction/13-25396-heat-and-glo-true-42-tranquil-greige-with-padthaway-stone-worl.webp",
    alt: "Heat & Glo True 42 traditional built-in gas fireplace framed by a Padthaway precast concrete mantel",
    body: (
      <>
        Deep fireboxes with realistic split-oak or birch log sets, masonry-style brick or
        herringbone interiors, and warm glowing embers. Ideal when you want the classic hearth
        look paired with a <Link href="/mantels/traditional" className="text-[color:var(--accent)] hover:underline">traditional precast mantel</Link> or{" "}
        <Link href="/mantels/wood-surrounds" className="text-[color:var(--accent)] hover:underline">solid wood surround</Link>. Featured
        lines include <Link href="/fireplaces/heat-and-glo" className="text-[color:var(--accent)] hover:underline">Heat &amp; Glo</Link> (True,
        6K/8K, SL series), <Link href="/fireplaces/mendota" className="text-[color:var(--accent)] hover:underline">Mendota</Link>,{" "}
        <Link href="/fireplaces/heatilator" className="text-[color:var(--accent)] hover:underline">Heatilator</Link>, and{" "}
        <Link href="/fireplaces/ortal" className="text-[color:var(--accent)] hover:underline">Ortal</Link> Wilderness Traditional.
      </>
    ),
  },
  {
    title: "See-Through (Double-Sided)",
    image: "/projects/audited-new-construction/03-26560-heat-and-glo-primo-ii-60-see-through.webp",
    alt: "Heat & Glo Primo II 60-inch see-through built-in gas fireplace connecting two living spaces",
    body: (
      <>
        Connects two interior spaces — such as a living room and dining room, or a primary
        bedroom and bath — with a shared view of the fire. Available in both linear and
        traditional profiles from <Link href="/fireplaces/heat-and-glo" className="text-[color:var(--accent)] hover:underline">Heat &amp; Glo</Link>,{" "}
        <Link href="/fireplaces/napoleon" className="text-[color:var(--accent)] hover:underline">Napoleon</Link>,{" "}
        <Link href="/fireplaces/ortal" className="text-[color:var(--accent)] hover:underline">Ortal</Link>,{" "}
        <Link href="/fireplaces/flare" className="text-[color:var(--accent)] hover:underline">Flare</Link>, and{" "}
        <Link href="/fireplaces/stellar" className="text-[color:var(--accent)] hover:underline">Stellar Custom Fireplaces</Link>.
      </>
    ),
  },
  {
    title: "Multi-Sided, Corner & Room-Definer",
    image: "/brands/flare-styles/double-corner.png",
    alt: "Flare double-corner multi-sided linear gas fireplace design",
    body: (
      <>
        Left-corner, right-corner, three-sided bay, and peninsula room-definer fireplaces turn a
        structural column or partition wall into an architectural centerpiece. Explore frameless
        multi-sided systems from <Link href="/fireplaces/ortal" className="text-[color:var(--accent)] hover:underline">Ortal</Link>,{" "}
        <Link href="/fireplaces/flare" className="text-[color:var(--accent)] hover:underline">Flare</Link>, and{" "}
        <Link href="/fireplaces/stellar" className="text-[color:var(--accent)] hover:underline">Stellar Custom Fireplaces</Link>.
      </>
    ),
  },
  {
    title: "Direct-Vent Sealed Combustion Technology",
    image: "/projects/audited-new-construction/18-28341-heat-and-glo-sl-9-ift.webp",
    alt: "Heat & Glo SL-9-IFT direct-vent gas fireplace installation",
    body: "Modern built-in gas fireplaces use sealed direct-vent piping that draws outside air for combustion and exhausts 100% of byproducts outdoors through the roof or an exterior wall. That keeps indoor air clean, prevents cold chimney drafts, and allows flexible placement in new construction and remodels without building a masonry chimney.",
  },
];

const brands = [
  { name: "Heat & Glo", href: "/fireplaces/heat-and-glo", description: "Traditional, linear, see-through, and high-efficiency direct-vent gas fireplaces" },
  { name: "Ortal", href: "/fireplaces/ortal", description: "Frameless architectural linear, corner, three-sided, and Wilderness gas fireplaces" },
  { name: "Mendota", href: "/fireplaces/mendota", description: "Luxury traditional and linear gas fireplaces known for detailed log sets and flame realism" },
  { name: "Napoleon", href: "/fireplaces/napoleon", description: "Contemporary linear (Vector, Luxuria) and traditional direct-vent gas fireplaces" },
  { name: "Flare Fireplaces", href: "/fireplaces/flare", description: "Frameless modern linear, corner, see-through, and room-definer gas fireplaces" },
  { name: "Heatilator", href: "/fireplaces/heatilator", description: "Dependable builder-grade and residential direct-vent gas fireplaces" },
  { name: "Stellar Custom Fireplaces", href: "/fireplaces/stellar", description: "Custom-engineered architectural gas fireplaces (single-sided, see-through, corner, bay, pier, island)" },
];

const installations = [
  {
    src: "/projects/audited-new-construction/12-1-cosmo36-ift-b-view-1.webp",
    caption: "Heat & Glo Cosmo 36 linear direct-vent gas fireplace",
  },
  {
    src: "/projects/audited-new-construction/08-ortal-wtr42.webp",
    caption: "Ortal Wilderness Traditional 42 built-in gas fireplace",
  },
  {
    src: "/projects/audited-new-construction/10-napoleon-luxuria-62-see-through-lvx62n2n-1.webp",
    caption: "Napoleon Luxuria 62 see-through linear gas fireplace",
  },
  {
    src: "/projects/audited-new-construction/16-28194-mezzo36-c-with-quattro-front.webp",
    caption: "Heat & Glo Mezzo 36 linear gas fireplace with Quattro front",
  },
];

const faqs = [
  {
    question: "What is the difference between a built-in gas fireplace and a gas fireplace insert?",
    answer:
      "A built-in (zero-clearance) gas fireplace is a complete self-contained appliance framed directly into a wall during new construction or a remodel, with its own direct-vent piping. A gas fireplace insert is designed specifically to slide inside an existing masonry or factory-built wood-burning firebox and vent through the existing chimney.",
  },
  {
    question: "Do built-in gas fireplaces require a traditional masonry chimney?",
    answer:
      "No. Direct-vent built-in gas fireplaces use coaxial metal vent pipe that can terminate either vertically through the roof or horizontally through an exterior wall, depending on the model and layout.",
  },
  {
    question: "Can I mount a TV or mantel above a built-in gas fireplace?",
    answer:
      "In many cases, yes — provided you follow the specific fireplace manufacturer's clearance-to-combustibles chart or use an approved heat-management kit. Choosing a non-combustible precast concrete mantel also allows tighter surround placement than combustible wood, while still respecting the appliance manual.",
  },
  {
    question: "Which built-in gas fireplace brands does California Mantel & Fireplace install?",
    answer:
      "We carry and install Heat & Glo, Ortal, Mendota, Napoleon, Flare Fireplaces, Heatilator, and Stellar Custom Fireplaces.",
  },
  {
    question: "Can a built-in gas fireplace run on natural gas or propane?",
    answer:
      "Most direct-vent gas fireplace models we carry are available in natural gas and can be ordered or converted for liquid propane (LP). Confirming your fuel supply early ensures the right burner and valve kit are specified.",
  },
  {
    question: "Do you handle both the fireplace installation and the mantel surround?",
    answer:
      "Yes. California Mantel & Fireplace manufactures precast concrete and solid wood mantels in-house in California and installs both the fireplace appliance and the surround with our own licensed, factory-trained crews across California and Nevada.",
  },
];

const pageUrl = `${SITE_URL}/fireplaces/gas`;

const pageSchema = collectionPageSchema({
  url: pageUrl,
  name: "Built-In Gas Fireplaces",
  description: metadata.description,
  breadcrumbs: [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Fireplaces", url: `${SITE_URL}/fireplaces` },
    { name: "Built-In Gas Fireplaces", url: pageUrl },
  ],
  items: brands.map((b) => ({ name: b.name, url: `${SITE_URL}${b.href}` })),
});

const faqSchema = faqPageSchema(pageUrl, faqs.map((f) => ({ question: f.question, answer: f.answer })));

export default function BuiltInGasFireplacesPage() {
  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={faqSchema} />

      <EditorialPageHero
        eyebrow="New Construction & Remodels"
        title="Built-In Gas Fireplaces"
        description="Whether you are framing a new great room, remodeling a living room wall, or replacing an outdated factory-built box, a built-in direct-vent gas fireplace gives you clean architectural lines, sealed combustion, and reliable heat at the push of a button. California Mantel & Fireplace supplies and installs leading gas fireplace brands — paired with our own California-manufactured precast concrete and solid wood mantels — across California and Nevada."
      />

      {/* Quick distinction callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="border border-[color:var(--sand-deep)] bg-[#F9F7F3] p-6 sm:p-8">
          <p className="text-stone-600 leading-relaxed">
            <strong className="text-stone-900">Converting an existing wood-burning fireplace?</strong>{" "}
            If you want to slide a sealed gas unit into an existing masonry or factory-built
            firebox without reframing the wall, explore our{" "}
            <Link href="/fireplaces/gas-inserts" className="text-[color:var(--accent)] hover:underline">
              gas fireplace inserts
            </Link>{" "}
            or read{" "}
            <Link
              href="/insights/how-to-choose-a-gas-fireplace-insert"
              className="text-[color:var(--accent)] hover:underline"
            >
              how to choose a gas fireplace insert
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Styles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2
          className="text-2xl font-medium text-stone-900 mb-10"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Built-In Gas Fireplace Styles
        </h2>
        <div className="space-y-12">
          {styles.map((s) => (
            <div key={s.title} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-100">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div>
                <h3
                  className="text-xl font-medium text-stone-900 mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {s.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="bg-[#F9F7F3] border-y border-[color:var(--sand-deep)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl font-medium text-stone-900 mb-8"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Gas Fireplace Brands We Carry
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((b) => (
              <Link
                key={b.href}
                href={b.href}
                className="group border border-[color:var(--sand-deep)] bg-white p-6 hover:border-[color:var(--accent)] transition-all"
              >
                <h3
                  className="text-lg font-medium text-stone-900 mb-2 group-hover:text-[color:var(--accent)] transition-colors"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {b.name}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">{b.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent installations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2
          className="text-2xl font-medium text-stone-900 mb-8"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Recent Built-In Gas Fireplace Installations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {installations.map((item) => (
            <div key={item.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-100">
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <p className="mt-2 text-xs text-[color:var(--ink)]/60">{item.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Booking & Estimate CTA */}
      <section className="bg-stone-50 py-14 border-t border-stone-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl md:text-3xl font-medium text-stone-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Planning a built-in gas fireplace?
          </h2>
          <p className="text-stone-500 leading-relaxed mb-8 max-w-2xl mx-auto">
            Bring your architectural plans, rough-in measurements, or inspiration photos to a
            consultation. Our team coordinates framing clearances, venting routes, appliance
            selection, and custom mantel pairing under one roof.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="inline-block bg-[color:var(--ink)] hover:bg-[color:var(--accent)] text-white px-8 py-3.5 rounded-sm font-medium transition-colors"
            >
              Book a Showroom Consultation
            </Link>
            <Link
              href="/estimate"
              className="inline-block border border-[color:var(--accent)] text-[color:var(--accent)] hover:bg-[color:var(--accent)] hover:text-white px-8 py-3.5 rounded-sm font-medium transition-colors"
            >
              Request Project Estimate
            </Link>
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

      <InstantEstimateCTA />
    </>
  );
}
