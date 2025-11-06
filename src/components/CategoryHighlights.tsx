import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

const highlights = [
  {
    id: "women",
    title: "Women",
    description: "Fluid tailoring, breathable knits, and modular layers.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "men",
    title: "Men",
    description: "Considered essentials cut with modern precision.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "accessories",
    title: "Accessories",
    description: "Elevated accents in natural textures and refined leather.",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80"
  }
];

export function CategoryHighlights() {
  const counts = highlights.map((highlight) => ({
    ...highlight,
    count: products.filter(
      (product) => product.category === highlight.title
    ).length
  }));

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
              Explore
            </p>
            <h2 className="font-display text-3xl text-brand sm:text-4xl">
              Discover the wardrobe pillars
            </h2>
          </div>
          <p className="max-w-xl text-slate-600">
            Distilled design language, wearable palettes, and thoughtful details. Shop by
            category to curate your edit.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {counts.map((category) => (
            <Link
              key={category.id}
              href={`#${category.id}`}
              className="group relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative h-72 w-full">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-2 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl text-brand">{category.title}</h3>
                  <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
                    {category.count} pieces
                  </span>
                </div>
                <p className="text-sm text-slate-600">{category.description}</p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Shop {category.title}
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
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
