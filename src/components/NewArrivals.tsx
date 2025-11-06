import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function NewArrivals() {
  const arrivals = products.filter((product) => product.newArrival);

  return (
    <section
      id="new-arrivals"
      className="relative overflow-hidden bg-gradient-to-b from-white via-brand-light/60 to-white py-16"
    >
      <div className="absolute inset-x-0 -top-24 h-48 bg-brand-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
            Fresh Edits
          </p>
          <h2 className="font-display text-3xl text-brand sm:text-4xl">
            New arrivals for the season ahead
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600">
            A tight edit of the latest pieces tailored in breathable natural fabrics.
            Wear them layered now and on their own later.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {arrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
