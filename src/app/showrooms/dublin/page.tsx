import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import {
  DUBLIN_VIRTUAL_COPY,
  DUBLIN_VIRTUAL_BOOKING_LABEL,
  DUBLIN_VISIT_REQUEST_LABEL,
  DUBLIN_VISIT_REQUEST_HREF,
  getShowroom,
  showroomSchema,
} from "@/lib/business-data";
import { faqPageSchema } from "@/lib/schema";

import EditorialPageHero from "@/components/EditorialPageHero";
export const metadata = {
  title: "Dublin Fireplace & Mantel Showroom | California Mantel",
  description:
    "Virtual and by-appointment fireplace consultations from our Dublin showroom at 6681 Sierra Ln Ste D, serving the Tri-Valley and East Bay — gas & electric fireplaces, gas inserts, and custom mantels since 1987. Call (925) 436-1731.",
  alternates: { canonical: "/showrooms/dublin" },
};

const services = [
  "Gas fireplace & insert installation",
  "Fireplace repair & maintenance",
  "Electric fireplace installation (ideal for condos)",
  "Outdoor fireplace installation",
  "Custom mantel sales & installation",
];

const cities = [
  "Dublin", "Pleasanton", "San Ramon", "Livermore", "Danville",
  "Walnut Creek", "Concord", "Fremont", "Castro Valley",
  "Hayward", "San Leandro",
];

const faqs = [
  {
    question: "Is the Dublin showroom open for walk-ins?",
    answer:
      "No. Our Dublin showroom does not have walk-in hours. We offer virtual consultations by video or phone, and in-person showroom visits are available by scheduled request.",
  },
  {
    question: "How do I book a consultation with the Dublin team?",
    answer:
      "You can book a virtual consultation online at calmantel.com/booking?showroom=dublin, request a scheduled in-person visit through our contact form, or call (925) 436-1731.",
  },
  {
    question: "Where is the Dublin showroom located?",
    answer: "Our Dublin showroom is located at 6681 Sierra Ln Ste D, Dublin, CA 94568 (by scheduled appointment only).",
  },
  {
    question: "What areas does the Dublin showroom serve?",
    answer:
      "Our Dublin team serves the Tri-Valley and greater East Bay, including Dublin, Pleasanton, San Ramon, Livermore, Danville, Walnut Creek, Concord, Fremont, Castro Valley, Hayward, and San Leandro.",
  },
  {
    question: "What services does the Dublin team provide?",
    answer:
      "Dublin offers gas fireplace and gas insert installation, electric fireplace installation (including condos and townhomes), outdoor fireplace installation, custom precast concrete and solid wood mantel sales and installation, and fireplace repair and maintenance.",
  },
  {
    question: "Can you help with Bay Area wood-to-gas fireplace conversions?",
    answer:
      "Yes. Converting an open wood-burning fireplace to a sealed direct-vent gas insert is one of our most common East Bay projects. Bring your five firebox measurements to a virtual consultation and we will match insert sizes, venting, and surround options to your home.",
  },
];

const dublinFaqSchema = faqPageSchema(
  "https://www.calmantel.com/showrooms/dublin",
  faqs.map((item) => ({ question: item.question, answer: item.answer })),
);

export default function DublinShowroomPage() {
  const showroom = getShowroom("dublin")!;
  return (
    <>
      <JsonLd data={showroomSchema(showroom)} />
      <JsonLd data={dublinFaqSchema} />
      <EditorialPageHero
        eyebrow="Northern California"
        title="Dublin Showroom"
        description="A refined East Bay showroom for fireplace systems, mantel selections, and project guidance across Northern California."
      />

      {/* Prominent, non-dismissible notice: Dublin has no walk-in hours. */}
      <section className="bg-[color:var(--ink)] text-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              className="text-2xl sm:text-3xl font-medium text-[color:var(--accent)]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              By Appointment Only
            </h2>
            <p className="mt-2 text-white/80 leading-relaxed">
              Our Dublin showroom has no walk-in hours. Book a virtual consultation or
              request an in-person visit.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              href="/booking?showroom=dublin"
              className="inline-block bg-[color:var(--accent)] hover:bg-[color:var(--accent-dark)] text-white px-6 py-3 rounded font-medium text-sm transition-colors"
            >
              {DUBLIN_VIRTUAL_BOOKING_LABEL} →
            </Link>
            <Link
              href={DUBLIN_VISIT_REQUEST_HREF}
              className="inline-block border border-white/50 text-white hover:bg-white/10 px-6 py-3 rounded font-medium text-sm transition-colors"
            >
              {DUBLIN_VISIT_REQUEST_LABEL} →
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2
              className="text-2xl font-medium text-stone-900 mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              About This Showroom
            </h2>
            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>
                Our Dublin showroom brings the full California Mantel &amp; Fireplace
                experience to the Tri-Valley and greater East Bay. With nearly four
                decades of experience, our team of certified hearth professionals
                provides the same level of service and craftsmanship as our flagship
                Sacramento location.
              </p>
              <p>
                The showroom features live-burning fireplace displays, a custom mantel
                gallery, and experts who can help you design the perfect fireplace
                solution — whether you&apos;re upgrading an existing fireplace, converting
                from wood to gas, or installing a brand-new electric unit in a condo.
              </p>
              <p>
                This showroom now offers <strong>virtual consultations</strong> — meet
                one-on-one with a hearth specialist by video or phone from wherever you
                are. Want to see the mantels and live-burning displays in person instead?
                You can request an in-person visit and our team will coordinate a date
                with you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-5">
              <Link
                href="/booking?showroom=dublin"
                className="inline-block bg-[color:var(--accent)] hover:bg-[color:var(--accent-dark)] text-white px-6 py-3 rounded font-medium text-sm transition-colors"
              >
                {DUBLIN_VIRTUAL_BOOKING_LABEL} →
              </Link>
              <Link
                href={DUBLIN_VISIT_REQUEST_HREF}
                className="inline-block border border-[color:var(--ink)]/25 text-[color:var(--ink)] hover:border-[color:var(--ink)] px-6 py-3 rounded font-medium text-sm transition-colors"
              >
                {DUBLIN_VISIT_REQUEST_LABEL} →
              </Link>
            </div>
          </div>

          <div>
            <h2
              className="text-2xl font-medium text-stone-900 mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              What to expect from a Dublin consultation
            </h2>
            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>
                Our Dublin location operates by appointment with virtual consultations as the
                fastest way to get started. In a virtual video or phone session, a certified
                hearth specialist reviews your room photos, firebox measurements, venting
                path, and mantel style preferences — whether you are converting a
                wood-burning fireplace to a{" "}
                <Link href="/fireplaces/gas-inserts" className="text-[color:var(--accent)] hover:underline">
                  gas insert
                </Link>
                , planning a built-in{" "}
                <Link href="/fireplaces/gas" className="text-[color:var(--accent)] hover:underline">
                  gas fireplace
                </Link>{" "}
                remodel, or adding a zero-vent{" "}
                <Link href="/fireplaces/electric" className="text-[color:var(--accent)] hover:underline">
                  electric fireplace
                </Link>{" "}
                in a condo or townhome.
              </p>
              <p>
                Prefer to see precast concrete finishes, wood species, and live-burning
                displays in person?{" "}
                <Link href={DUBLIN_VISIT_REQUEST_HREF} className="text-[color:var(--accent)] hover:underline">
                  Request an in-person visit
                </Link>{" "}
                and our team will coordinate a scheduled appointment at 6681 Sierra Ln Ste D.
              </p>
            </div>
          </div>

          <div>
            <h2
              className="text-2xl font-medium text-stone-900 mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Services Offered
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <li key={s} className="flex items-start gap-2 text-stone-600 text-sm">
                  <span className="text-[color:var(--accent)] mt-0.5 flex-shrink-0 font-medium">✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2
              className="text-2xl font-medium text-stone-900 mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Cities We Serve
            </h2>
            <div className="flex flex-wrap gap-2">
              {cities.map((c) => (
                <span key={c} className="bg-stone-100 text-stone-600 text-sm px-3 py-1 rounded-sm">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="text-2xl font-medium text-stone-900 mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Frequently asked questions about our Dublin showroom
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
        </div>

        <div className="space-y-6">
          <div className="border border-stone-200 rounded-sm p-6">
            <h3
              className="text-lg font-medium text-stone-900 mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Location & Hours
            </h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-1">Address</p>
                <p className="text-stone-700">6681 Sierra Ln Ste D</p>
                <p className="text-stone-700">Dublin, CA 94568</p>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("6681 Sierra Ln Ste D, Dublin, CA 94568")}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-1.5 text-[color:var(--accent)] hover:underline">Get Directions →</a>
              </div>
              <div>
                <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-1">Hours</p>
                <p className="text-stone-700 font-medium">{DUBLIN_VIRTUAL_COPY}</p>
                <Link
                  href="/booking?showroom=dublin"
                  className="inline-block mt-1.5 text-[color:var(--accent)] hover:underline font-medium"
                >
                  {DUBLIN_VIRTUAL_BOOKING_LABEL} →
                </Link>
                <Link
                  href={DUBLIN_VISIT_REQUEST_HREF}
                  className="block mt-1 text-stone-500 hover:underline text-sm"
                >
                  {DUBLIN_VISIT_REQUEST_LABEL} →
                </Link>
              </div>
              <div>
                <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-1">Phone</p>
                <a href="tel:9254361731" className="text-[color:var(--accent)] font-medium hover:text-[color:var(--ink)]">
                  (925) 436-1731
                </a>
              </div>
            </div>
          </div>

          <div className="bg-[color:var(--accent)] text-white rounded-sm p-6">
            <h3 className="text-lg font-medium mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
              Plan Your Showroom Visit
            </h3>
            <p className="text-amber-100 text-sm mb-4">
              {DUBLIN_VIRTUAL_COPY} Book a virtual consultation below, or request a
              date to see the showroom in person.
            </p>
            <Link
              href="/booking?showroom=dublin"
              className="block text-center bg-white text-[color:var(--accent)] hover:bg-amber-50 px-5 py-2.5 rounded font-medium text-sm transition-colors"
            >
              {DUBLIN_VIRTUAL_BOOKING_LABEL}
            </Link>
            <Link
              href={DUBLIN_VISIT_REQUEST_HREF}
              className="block text-center mt-2 border border-white/60 text-white hover:bg-white/10 px-5 py-2.5 rounded font-medium text-sm transition-colors"
            >
              {DUBLIN_VISIT_REQUEST_LABEL}
            </Link>
            <p className="text-center text-white/80 text-xs mt-3">
              Prefer to call?{" "}
              <a href="tel:9254361731" className="font-medium text-white hover:underline">
                (925) 436-1731
              </a>
            </p>
            <Link
              href="/estimate"
              className="block text-center mt-3 text-white/85 hover:text-white text-xs uppercase tracking-[0.14em] transition-colors"
            >
              Request Project Estimate →
            </Link>
          </div>

          <div className="border border-stone-200 rounded-sm p-6">
            <h3 className="text-sm font-medium text-stone-400 uppercase tracking-wider mb-3">
              Other Showrooms
            </h3>
            <div className="space-y-2">
              <Link href="/showrooms/anaheim" className="block text-sm text-stone-700 hover:text-[color:var(--accent)] transition-colors">
                → Anaheim (Southern CA)
              </Link>
              <Link href="/showrooms/sacramento" className="block text-sm text-stone-700 hover:text-[color:var(--accent)] transition-colors">
                → Sacramento (Northern CA)
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
