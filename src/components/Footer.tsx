import Link from "next/link";
import Image from "next/image";
import {
  showrooms as showroomData,
  formatAddress,
  DUBLIN_VIRTUAL_BOOKING_LABEL,
  DUBLIN_VISIT_REQUEST_LABEL,
  DUBLIN_VISIT_REQUEST_HREF,
} from "@/lib/business-data";
import ShowroomHoursLines from "@/components/ShowroomHoursLines";

// Sacramento (HQ) leads, matching the original footer order.
const footerShowroomOrder = ["sacramento", "anaheim", "dublin"];
const showrooms = footerShowroomOrder
  .map((slug) => showroomData.find((s) => s.slug === slug))
  .filter((s): s is NonNullable<typeof s> => Boolean(s))
  .map((s) => ({
    city: s.city,
    slug: s.slug,
    address: formatAddress(s),
    phone: s.phone,
    tel: s.tel,
    virtualOnly: s.virtualOnly,
  }));

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <Link href="/" className="inline-block mb-4">
            <Image
              src="/logo.png"
              alt="California Mantel & Fireplace, Inc."
              width={180}
              height={50}
              className="h-10 w-auto brightness-0 invert"
            />
          </Link>
          <p className="text-sm leading-relaxed text-gray-400">
            Aussie-American family-owned and operated since 1987. Manufacturing mantels
            and installing gas & electric fireplaces across California and Nevada, including Reno & Lake Tahoe.
          </p>
          <p className="text-xs text-gray-500 mt-3">
            CA Contractor License #675006 · NV Contractor License #0080468
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h3>
          <ul className="space-y-2 text-sm">
            {[
              { label: "Book a Showroom Consultation", href: "/booking" },
              { label: "Guided Project Estimate", href: "/instant-estimate" },
              { label: "Detailed Project Request", href: "/estimate" },
              { label: "Mantels", href: "/mantels" },
              { label: "Fireplaces", href: "/fireplaces" },
              { label: "Warehouse Clearance", href: "/fireplaces/overstock" },
              { label: "Projects", href: "/projects" },
              { label: "Showrooms", href: "/showrooms" },
              { label: "Insights", href: "/insights" },
              { label: "About Us", href: "/about" },
              { label: "Careers", href: "/careers" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-[#C8922A] transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Showrooms */}
        <div className="md:col-span-2">
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Showrooms</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            {showrooms.map((s) => (
              <div key={s.city}>
                <p className="text-white font-medium mb-1">{s.city}</p>
                <p className="text-gray-400 leading-relaxed">{s.address}</p>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`} target="_blank" rel="noopener noreferrer" className="text-[#C8922A] hover:text-white transition-colors mt-1 block">Get Directions →</a>
                <ShowroomHoursLines
                  slug={s.slug}
                  lineClassName="text-gray-400 mt-1"
                  noteClassName="text-gray-500 text-xs"
                  appointmentLabelClassName="text-[11px] font-semibold uppercase tracking-wider text-[#C8922A] mt-1"
                  showRegularClosedNote
                />
                <a href={`tel:${s.tel}`} className="text-[#C8922A] hover:text-white transition-colors mt-1 block">
                  {s.phone}
                </a>
                {s.virtualOnly && (
                  <>
                    <Link
                      href="/booking?showroom=dublin"
                      className="text-[#C8922A] hover:text-white transition-colors mt-1 block"
                    >
                      {DUBLIN_VIRTUAL_BOOKING_LABEL} →
                    </Link>
                    <Link
                      href={DUBLIN_VISIT_REQUEST_HREF}
                      className="text-gray-400 hover:text-white transition-colors mt-1 block"
                    >
                      {DUBLIN_VISIT_REQUEST_LABEL} →
                    </Link>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-600 space-x-4">
        <span>© {new Date().getFullYear()} California Mantel & Fireplace. All rights reserved.</span>
        <Link href="/sms-signup" className="hover:text-[#C8922A] transition-colors">
          SMS Sign-Up
        </Link>
        <Link href="/sms-terms-of-service" className="hover:text-[#C8922A] transition-colors">
          SMS Terms of Service
        </Link>
        <Link href="/sms-privacy-policy" className="hover:text-[#C8922A] transition-colors">
          SMS Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
