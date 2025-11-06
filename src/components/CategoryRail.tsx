import Link from "next/link";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

type CategoryRailProps = {
  category: "Women" | "Men" | "Accessories";
};

export function CategoryRail({ category }: CategoryRailProps) {
  const curated = products.filter((product) => product.category === category).slice(0, 3);

  return (
    <section id={category.toLowerCase()} className="bg-white py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
              {category}
            </p>
            <h2 className="font-display text-3xl text-brand sm:text-4xl">
              {category} favorites this week
            </h2>
          </div>
          <Link
            href="#collections"
            className="inline-flex items-center gap-2 rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brand hover:text-white"
          >
            View all styles
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
              <path strokeLinecap="round" strokeLinejoin="round" d="m13 6 6 6-6 6" />
            </svg>
          </Link>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {curated.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
