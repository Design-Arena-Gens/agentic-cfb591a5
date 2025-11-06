/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { Product, products as catalog } from "@/data/products";
import { ProductCard } from "./ProductCard";

type FilterState = {
  category: "All" | Product["category"];
  price: "All" | "Under 100" | "100-200" | "200+";
  search: string;
};

const priceFilters: FilterState["price"][] = ["All", "Under 100", "100-200", "200+"];

const categories: FilterState["category"][] = ["All", "Women", "Men", "Accessories"];

export function ProductCollection() {
  const [filters, setFilters] = useState<FilterState>({
    category: "All",
    price: "All",
    search: ""
  });

  const filteredProducts = useMemo(() => {
    return catalog.filter((product) => {
      const matchesCategory =
        filters.category === "All" || product.category === filters.category;

      const matchesPrice =
        filters.price === "All" ||
        (filters.price === "Under 100" && product.price < 100) ||
        (filters.price === "100-200" && product.price >= 100 && product.price <= 200) ||
        (filters.price === "200+" && product.price > 200);

      const matchesSearch =
        filters.search.trim().length === 0 ||
        product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.description.toLowerCase().includes(filters.search.toLowerCase());

      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [filters]);

  return (
    <section id="collections" className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
              Collections
            </p>
            <h2 className="mt-2 font-display text-3xl text-brand sm:text-4xl">
              Curated looks for every moment
            </h2>
            <p className="mt-3 max-w-xl text-slate-600">
              Browse new-season staples designed to mix, match, and layer. Use filters to
              tailor the edit to your preferences.
            </p>
          </div>
          <div className="flex gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilters((prev) => ({ ...prev, category }))}
                className={clsx(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  filters.category === category
                    ? "border-brand bg-brand text-white"
                    : "border-slate-300 text-slate-600 hover:border-brand hover:text-brand"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-brand-light/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3">
            {priceFilters.map((price) => (
              <button
                key={price}
                onClick={() => setFilters((prev) => ({ ...prev, price }))}
                className={clsx(
                  "rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition",
                  filters.price === price
                    ? "border-brand bg-brand text-white"
                    : "border-slate-300 text-slate-600 hover:border-brand hover:text-brand"
                )}
              >
                {price}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <input
              type="search"
              placeholder="Search for pieces"
              value={filters.search}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, search: event.target.value }))
              }
              className="w-full rounded-full border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z"
              />
            </svg>
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white/70 p-12 text-center">
            <h3 className="font-display text-2xl text-brand">No items found</h3>
            <p className="mt-2 text-sm text-slate-600">
              Try adjusting the filters or resetting your search to explore more styles.
            </p>
            <button
              onClick={() =>
                setFilters({
                  category: "All",
                  price: "All",
                  search: ""
                })
              }
              className="mt-6 inline-flex items-center rounded-full border border-brand px-5 py-2 text-sm font-semibold text-brand hover:bg-brand hover:text-white"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
