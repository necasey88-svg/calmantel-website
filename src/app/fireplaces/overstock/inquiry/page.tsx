import Image from "next/image";
import Link from "next/link";
import { overstockFireplaces } from "@/lib/overstock-data";
import OverstockInquiryForm from "./OverstockInquiryForm";

export const metadata = {
  title: "Overstock Fireplace Inquiry | California Mantel & Fireplace",
  description:
    "Ask California Mantel & Fireplace about availability, condition, included components, and pricing for an overstock fireplace unit.",
  robots: { index: false, follow: true },
};

type InquiryPageProps = {
  searchParams: Promise<{
    product?: string | string[];
    location?: string | string[];
  }>;
};

export default async function OverstockInquiryPage({
  searchParams,
}: InquiryPageProps) {
  const params = await searchParams;
  const productParam = params.product;
  const locationParam = params.location;
  const product =
    (Array.isArray(productParam) ? productParam[0] : productParam)?.trim() ||
    "General Overstock Inquiry";
  const location =
    (Array.isArray(locationParam) ? locationParam[0] : locationParam)?.trim() ||
    "Sacramento Warehouse";

  const unit = overstockFireplaces.find(
    (fireplace) => fireplace.sku === product && fireplace.location === location,
  );

  return (
    <main className="bg-[#F9F7F3] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm text-[color:var(--ink)]/50">
          <Link
            href="/fireplaces/overstock"
            className="transition-colors hover:text-[color:var(--accent)]"
          >
            Overstock Fireplaces
          </Link>
          <span className="mx-2">›</span>
          <span className="text-[color:var(--ink)]/75">Unit Inquiry</span>
        </nav>

        <div className="border border-[color:var(--sand-deep)] bg-white p-7 sm:p-10">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[color:var(--accent)]">
            Limited Availability
          </p>
          <h1
            className="mt-3 text-4xl font-medium leading-tight text-[color:var(--ink)] sm:text-5xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Ask about this unit.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[color:var(--ink)]/58">
            Tell us how we can help. Our team will confirm current availability,
            condition, included components, pricing, and installation compatibility.
          </p>

          <div className="mt-8 border border-[color:var(--sand-deep)] bg-[#F9F7F3] p-4">
            <div className="flex gap-4">
              {unit?.image && (
                <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-[color:var(--sand-deep)] bg-[#F5F2EC] sm:h-24 sm:w-24">
                  <Image
                    src={unit.image}
                    alt={`${unit.manufacturer} ${unit.name}`}
                    fill
                    sizes="96px"
                    className={`object-contain ${unit.quantity === 0 ? "opacity-50 grayscale" : ""}`}
                  />
                </div>
              )}
              <div className="min-w-0 flex-1">
                {unit ? (
                  <>
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[color:var(--accent)]">
                      {unit.manufacturer}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-[color:var(--ink)] sm:text-base">
                      {unit.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[color:var(--ink)]/58">
                      {unit.details}
                    </p>
                  </>
                ) : (
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[color:var(--ink)]/45">
                    Selected Overstock SKU
                  </p>
                )}
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[color:var(--ink)]/55">
                  <span>
                    SKU <span className="font-mono text-[color:var(--ink)]">{product}</span>
                  </span>
                  <span>
                    Location <span className="font-medium text-[color:var(--ink)]">{location}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <OverstockInquiryForm product={product} location={location} />
        </div>
      </div>
    </main>
  );
}
