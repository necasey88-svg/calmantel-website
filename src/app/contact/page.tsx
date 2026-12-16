import Link from "next/link";
import EditorialPageHero from "@/components/EditorialPageHero";
import ContactForm from "@/components/ContactForm";
import ShowroomHoursLines from "@/components/ShowroomHoursLines";
import {
  DUBLIN_VIRTUAL_COPY,
  DUBLIN_VIRTUAL_BOOKING_LABEL,
  DUBLIN_VISIT_REQUEST_LABEL,
} from "@/lib/business-data";

export const metadata = {
  title: "Contact Us | California Mantel & Fireplace",
  description:
    "Get in touch with California Mantel & Fireplace. Call or visit our Anaheim, Dublin, or Sacramento showrooms for custom mantels, fireplace installation, and project guidance.",
  alternates: { canonical: "/contact" },
};

const showrooms = [
  {
    city: "Anaheim",
    slug: "anaheim",
    address: "1430 S Anaheim Blvd, Anaheim, CA 92805",
    phone: "(714) 908-7388",
    tel: "7149087388",
    href: "/showrooms/anaheim",
  },
  {
    city: "Dublin",
    slug: "dublin",
    address: "6681 Sierra Ln Ste D, Dublin, CA 94568",
    hours: DUBLIN_VIRTUAL_COPY,
    phone: "(925) 436-1731",
    tel: "9254361731",
    href: "/showrooms/dublin",
    bookingHref: "/booking?showroom=dublin",
    virtualOnly: true,
  },
  {
    city: "Sacramento",
    slug: "sacramento",
    address: "4141 N Freeway Blvd, Sacramento, CA 95834",
    phone: "(916) 665-0627",
    tel: "9166650627",
    href: "/showrooms/sacramento",
  },
];

type ContactPageProps = {
  searchParams: Promise<{ topic?: string | string[]; product?: string | string[] }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const topic = Array.isArray(params.topic) ? params.topic[0] : params.topic;
  const productParam = Array.isArray(params.product) ? params.product[0] : params.product;
  const isDublinVisitRequest = topic === "dublin-visit";
  // CAD drawing pages link here as `/contact?topic=trade&product=<name>` so a
  // designer/builder who downloaded a CAD file can reach a rep for trade
  // pricing without us needing a standalone trade/wholesale page yet.
  const isTradeRequest = topic === "trade";

  return (
    <>
      <EditorialPageHero
        eyebrow="Contact"
        title="Start with the showroom nearest you."
        description="Connect with Anaheim, Dublin, or Sacramento to discuss a mantel, fireplace, masonry update, service question, or project estimate."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {showrooms.map((s) => (
            <div key={s.city} className="border border-[color:var(--sand-deep)] p-7">
              <h2
                className="text-xl font-medium text-stone-900 mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {s.city}
              </h2>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-1">Address</p>
                  <p className="text-stone-600">{s.address}</p>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-1 text-[color:var(--accent)] hover:underline">Get Directions →</a>
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-1">Hours</p>
                  {s.virtualOnly ? (
                    <p className="text-stone-600">{s.hours}</p>
                  ) : (
                    <ShowroomHoursLines slug={s.slug} lineClassName="text-stone-600" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-1">Phone</p>
                  <a href={`tel:${s.tel}`} className="text-[color:var(--accent)] font-medium hover:text-[color:var(--accent-dark)] transition-colors">
                    {s.phone}
                  </a>
                </div>
              </div>
              {s.bookingHref && (
                <Link
                  href={s.bookingHref}
                  className="block mt-5 text-center bg-[color:var(--accent)] hover:bg-[color:var(--accent-dark)] text-white px-4 py-2.5 rounded font-medium text-sm transition-colors"
                >
                  {s.virtualOnly ? DUBLIN_VIRTUAL_BOOKING_LABEL : "Book an Appointment"} →
                </Link>
              )}
              {s.virtualOnly && (
                <a
                  href="#contact-form"
                  className="block mt-2 text-center border border-[color:var(--sand-deep)] text-stone-700 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] px-4 py-2.5 rounded font-medium text-sm transition-colors"
                >
                  {DUBLIN_VISIT_REQUEST_LABEL} →
                </a>
              )}
              <Link
                href={s.href}
                className="inline-block mt-3 text-sm text-stone-500 hover:text-[color:var(--accent)] transition-colors"
              >
                Showroom details →
              </Link>
            </div>
          ))}
        </div>

        {/* Quick contact form */}
        {/* scroll-mt accounts for the sticky header (clearance bar + nav) so a
            #contact-form jump (e.g. from the trade CTA) doesn't land underneath it. */}
        <div id="contact-form" className="bg-[#F9F7F3] p-8 sm:p-10 max-w-2xl mx-auto scroll-mt-32">
          {isDublinVisitRequest ? (
            <>
              <h2
                className="text-2xl font-medium text-stone-900 mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Request a Dublin showroom visit
              </h2>
              <p className="text-stone-500 mb-6">
                Tell us your preferred date(s) below and a Dublin team member will confirm
                a time to see the showroom in person. Prefer to call?{" "}
                <a href="tel:9254361731" className="text-[color:var(--accent)] font-medium hover:underline">
                  (925) 436-1731
                </a>
                .
              </p>
            </>
          ) : isTradeRequest ? (
            <>
              <h2
                className="text-2xl font-medium text-stone-900 mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Trade & designer pricing
              </h2>
              <p className="text-stone-500 mb-6">
                Tell us about your project{productParam ? ` — including the ${productParam} mantel` : ""}{" "}
                and a sales rep will follow up with trade pricing and lead times.
              </p>
            </>
          ) : (
            <>
              <h2
                className="text-2xl font-medium text-stone-900 mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Send us a message
              </h2>
              <p className="text-stone-500 mb-6">
                A member of our team will follow up within one business day.
              </p>
            </>
          )}
          <ContactForm
            key={`${topic ?? "default"}:${productParam ?? ""}`}
            defaultSubject={
              isDublinVisitRequest
                ? "Dublin showroom visit request"
                : isTradeRequest
                ? "Trade / Designer Pricing Request"
                : undefined
            }
            defaultMessage={
              isDublinVisitRequest
                ? "Dublin showroom visit request — "
                : isTradeRequest
                ? `Trade/designer pricing request${productParam ? ` — ${productParam} mantel` : ""} — `
                : undefined
            }
            showPreferredDates={isDublinVisitRequest}
          />
        </div>

        {/* Online estimate CTA */}
        <div className="text-center mt-10">
          <p className="text-stone-500 mb-3">
            Have room photos or a specific project in mind?
          </p>
          <Link
            href="/estimate"
            className="inline-block border border-[color:var(--ink)] hover:bg-[color:var(--ink)] hover:text-white text-[color:var(--ink)] px-8 py-3.5 font-medium transition-colors"
          >
            Request a Detailed Project Estimate
          </Link>
        </div>
      </section>
    </>
  );
}
