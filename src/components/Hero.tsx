import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
            New Drop
          </p>
          <h1 className="mt-6 font-display text-4xl tracking-tight text-brand sm:text-5xl lg:text-6xl">
            Contemporary essentials crafted for a life in motion.
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Discover modular layers, breathable tailoring, and consciously
            sourced fabrics designed to elevate daily rituals.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#collections"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-slate-900"
            >
              Shop the Collection
            </Link>
            <Link
              href="#new-arrivals"
              className="inline-flex items-center justify-center rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand hover:bg-brand hover:text-white"
            >
              Explore New Arrivals
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-brand-accent/10 blur-3xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"
              alt="Model wearing modern clothing"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
