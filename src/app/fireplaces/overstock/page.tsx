import Link from "next/link";
import EditorialPageHero from "@/components/EditorialPageHero";
import OverstockInventory from "./OverstockInventory";
import {
  clearanceInStockModelCount,
  inStockOverstockFireplaces,
  overstockFireplaces,
} from "@/lib/overstock-data";

export type { OverstockFireplace } from "@/lib/overstock-data";

export const metadata = {
  title: "Warehouse Clearance Fireplaces | California Mantel & Fireplace",
  description:
    "Shop limited-quantity warehouse clearance gas, electric, luxury linear, outdoor, wood-burning, and gas log set units available from our Anaheim and Sacramento warehouses.",
  alternates: { canonical: "/fireplaces/overstock" },
};

const totalUnits = inStockOverstockFireplaces.reduce(
  (total, fireplace) => total + fireplace.quantity,
  0,
);

const manufacturerCount = new Set(
  inStockOverstockFireplaces.map((fireplace) => fireplace.manufacturer),
).size;

export default function OverstockFireplacesPage() {
  return (
    <>
      <EditorialPageHero
        eyebrow="Anaheim & Sacramento Warehouses / Limited Quantities"
        title="Warehouse clearance fireplaces, ready now."
        description="Shop in-stock gas, electric, luxury linear, outdoor, wood-burning, and gas log set units in limited quantities. Contact our team for clearance pricing, condition, included components, and installation compatibility."
      />

      <section className="border-b border-[color:var(--sand-deep)] bg-[#F9F7F3]">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-[color:var(--sand-deep)] px-4 sm:px-6 lg:px-8">
          <div className="py-6 pr-4 text-center">
            <p className="text-2xl font-medium text-[color:var(--ink)]">{clearanceInStockModelCount}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--ink)]/45">In-Stock Models</p>
          </div>
          <div className="px-4 py-6 text-center">
            <p className="text-2xl font-medium text-[color:var(--ink)]">{totalUnits}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--ink)]/45">Total Units</p>
          </div>
          <div className="py-6 pl-4 text-center">
            <p className="text-2xl font-medium text-[color:var(--ink)]">{manufacturerCount}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--ink)]/45">Brands</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[color:var(--sand-deep)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[color:var(--accent)]">Current Inventory</p>
            <h2
              className="mt-2 text-3xl font-medium text-[color:var(--ink)]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Anaheim & Sacramento Warehouse inventory
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[color:var(--ink)]/55">
            Browse clearance units by warehouse, type, brand, or SKU. Inventory and condition will be confirmed before purchase.
          </p>
        </div>
        <OverstockInventory fireplaces={overstockFireplaces} />
      </section>

      <section className="border-y border-[color:var(--sand-deep)] bg-[#F9F7F3] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[color:var(--accent)]">Availability & Pricing</p>
          <h2
            className="mt-3 text-3xl font-medium text-[color:var(--ink)]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Let us confirm the right unit for your project.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[color:var(--ink)]/58">
            Overstock purchases are final and must be reviewed for fuel type, venting, framing, included accessories, condition, and local installation requirements before purchase.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="bg-[color:var(--ink)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[color:var(--accent)]"
            >
              Request Overstock Pricing
            </Link>
            <a
              href="tel:7149087388"
              className="border border-[color:var(--ink)]/20 px-6 py-3 text-sm font-medium text-[color:var(--ink)] transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
            >
              Call (714) 908-7388
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
