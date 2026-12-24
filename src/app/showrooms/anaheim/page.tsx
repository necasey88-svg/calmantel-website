import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { getShowroom, showroomSchema } from "@/lib/business-data";

import EditorialPageHero from "@/components/EditorialPageHero";
import ShowroomHoursLines from "@/components/ShowroomHoursLines";
export const metadata = {
  title: "Anaheim Fireplace & Mantel Showroom | California Mantel",
  description:
    "Visit our Anaheim showroom at 1430 S Anaheim Blvd — Orange County's most complete hearth destination. Gas & electric fireplaces, custom mantels, and masonry since 1987. Call (714) 908-7388.",
  alternates: { canonical: "/showrooms/anaheim" },
};

const services = [
  "Gas fireplace installation & service",
  "Electric fireplace installation",
  "Outdoor fireplace installation",
  "Custom mantel manufacturing & installation",
  "Fireplace repair & maintenance",
  "Masonry services (exclusively at this location)",
];

const cities = [
  "Anaheim", "Orange", "Irvine", "Fullerton", "Yorba Linda",
  "Garden Grove", "Tustin", "Santa Ana", "Brea", "Placentia",
  "Los Angeles County", "Riverside County", "San Diego County",
];

const faqs = [
  {
    question: "Where is the California Mantel & Fireplace Anaheim showroom?",
    answer: "Our Anaheim showroom is at 1430 S Anaheim Blvd, Anaheim, CA 92805.",
  },
  {
    question: "What are the Anaheim showroom hours?",
    answer:
      "The Anaheim showroom is open Monday through Saturday, 9:00 AM to 5:00 PM. Holiday hours may differ, so check the hours listed on this page before visiting.",
  },
  {
    question: "What services does the Anaheim showroom offer?",
    answer:
      "Anaheim offers gas fireplace installation and service, electric fireplace installation, outdoor fireplace installation, custom mantel manufacturing and installation, fireplace repair and maintenance, and masonry services.",
  },
  {
    question: "Which location offers masonry services?",
    answer:
      "Anaheim is our only location offering masonry services, including brick, stone, and Rumford-style fireplace construction for new builds and major renovations.",
  },
  {
    question: "What areas does the Anaheim showroom serve?",
    answer:
      "Our Anaheim showroom serves Orange County, including Anaheim, Orange, Irvine, Fullerton, Yorba Linda, Garden Grove, Tustin, Santa Ana, Brea, and Placentia, as well as Los Angeles County, Riverside County, and San Diego County.",
  },
  {
    question: "How do I book a visit to the Anaheim showroom?",
    answer:
      "You can book an appointment online to meet one-on-one with an Anaheim hearth consultant, or start with a project estimate.",
  },
];

const anaheimFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.calmantel.com/showrooms/anaheim#faq",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function AnaheimShowroomPage() {
  const showroom = getShowroom("anaheim")!;
  return (
    <>
      <JsonLd data={showroomSchema(showroom)} />
      <JsonLd data={anaheimFaqSchema} />
      <EditorialPageHero
        eyebrow="Southern California"
        title="Anaheim Showroom"
        description="Orange County's original hearth destination for live-burning fireplace displays, custom mantels, and full masonry services."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main content */}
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
                Our Anaheim showroom is Southern California&apos;s original California Mantel &amp;
                Fireplace location, serving Orange County homeowners and developers since 1987.
                As a family-owned operation, we maintain full project oversight from initial
                consultation through final inspection.
              </p>
              <p>
                The showroom features live-burning gas fireplace displays, a full custom
                mantel gallery, and a team of licensed, certified hearth professionals
                ready to help you design the perfect fireplace for your home.
              </p>
              <p>
                Anaheim is our only location offering masonry services — including
                brick, stone, and Rumford-style fireplace construction for new builds
                and major renovations.
              </p>
            </div>
          </div>

          <div>
            <h2
              className="text-2xl font-medium text-stone-900 mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              What you&apos;ll see in our Anaheim showroom
            </h2>
            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>
                Our Anaheim showroom features live-burning gas fireplace displays and a full
                custom mantel gallery, so you can compare flames, surrounds, and finishes side
                by side instead of from pictures alone. Anaheim is also our only location
                offering masonry services, including brick, stone, and Rumford-style fireplace
                construction. Our team of licensed, certified hearth professionals can walk you
                through the options and help you design the right fireplace for your home.
              </p>
              <p>
                Want time with a consultant?{" "}
                <Link href="/booking?showroom=anaheim" className="text-[color:var(--accent)] hover:underline">
                  Book an appointment at our Anaheim showroom
                </Link>
                .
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
                <span
                  key={c}
                  className="bg-stone-100 text-stone-600 text-sm px-3 py-1 rounded-sm"
                >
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
              Frequently asked questions about our Anaheim showroom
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

        {/* Sidebar */}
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
                <p className="text-stone-700">1430 S Anaheim Blvd</p>
                <p className="text-stone-700">Anaheim, CA 92805</p>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("1430 S Anaheim Blvd, Anaheim, CA 92805")}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-1.5 text-[color:var(--accent)] hover:underline">Get Directions →</a>
              </div>
              <div>
                <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-1">Hours</p>
                <ShowroomHoursLines slug="anaheim" lineClassName="text-stone-700" />
              </div>
              <div>
                <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-1">Phone</p>
                <a href="tel:7149087388" className="text-[color:var(--accent)] font-medium hover:text-[color:var(--ink)]">
                  (714) 908-7388
                </a>
              </div>
            </div>
          </div>

          <div className="bg-[color:var(--accent)] text-white rounded-sm p-6">
            <h3
              className="text-lg font-medium mb-2"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Book This Showroom
            </h3>
            <p className="text-amber-100 text-sm mb-4">
              Meet one-on-one with an Anaheim hearth consultant, or start with a project estimate.
            </p>
            <Link
              href="/booking?showroom=anaheim"
              className="block text-center bg-white text-[color:var(--accent)] hover:bg-amber-50 px-5 py-2.5 rounded font-medium text-sm transition-colors"
            >
              Book an Appointment
            </Link>
            <Link
              href="/estimate"
              className="block text-center mt-2 text-white/85 hover:text-white text-xs uppercase tracking-[0.14em] transition-colors"
            >
              Request Project Estimate →
            </Link>
          </div>

          <div className="border border-stone-200 rounded-sm p-6">
            <h3 className="text-sm font-medium text-stone-400 uppercase tracking-wider mb-3">
              Other Showrooms
            </h3>
            <div className="space-y-2">
              <Link href="/showrooms/dublin" className="block text-sm text-stone-700 hover:text-[color:var(--accent)] transition-colors">
                → Dublin (Bay Area)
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
