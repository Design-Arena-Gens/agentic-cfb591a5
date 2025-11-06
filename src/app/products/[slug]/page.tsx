import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

type ProductPageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return {
      title: "Product not found | Loom & Thread"
    };
  }

  return {
    title: `${product.name} | Loom & Thread`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Loom & Thread`,
      description: product.description,
      images: [
        {
          url: product.image,
          width: 1200,
          height: 1500
        }
      ]
    }
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5" />
            <path strokeLinecap="round" strokeLinejoin="round" d="m12 19-7-7 7-7" />
          </svg>
          Back to shop
        </Link>

        <div className="mt-10 grid gap-12 md:grid-cols-[1.1fr,0.9fr] md:items-start">
          <div className="overflow-hidden rounded-[2.5rem] border border-slate-200">
            <div className="relative aspect-[4/5] bg-slate-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
                {product.category}
              </p>
              <h1 className="mt-3 font-display text-4xl text-brand">{product.name}</h1>
              <p className="mt-4 text-slate-600">{product.description}</p>
            </div>

            <p className="text-3xl font-semibold text-brand">{formatPrice(product.price)}</p>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Colors
                </h3>
                <div className="mt-2 flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Sizes
                </h3>
                <div className="mt-2 flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className="h-10 w-16 rounded-full border border-slate-300 text-sm font-medium text-slate-600 transition hover:border-brand hover:text-brand"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-slate-900 sm:flex-none sm:px-8">
                Add to bag
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16" />
                </svg>
              </button>
              <button className="inline-flex items-center justify-center rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand hover:bg-brand hover:text-white">
                Add to wishlist
              </button>
            </div>
            <div className="rounded-3xl bg-brand-light/60 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                Details
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-6 text-sm text-slate-600">
                <li>Complimentary alterations with every purchase</li>
                <li>Free carbon-neutral shipping &amp; returns</li>
                <li>Crafted from responsibly sourced materials</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
