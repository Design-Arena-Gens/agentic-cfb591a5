const testimonials = [
  {
    quote:
      "Every piece feels elevated yet effortless. The fabrics breathe and move with me throughout the day.",
    name: "Sofia Perez",
    title: "Stylist & Creative Director"
  },
  {
    quote:
      "The layering pieces are thoughtfully designed. Each collection mixes seamlessly with the last.",
    name: "Michael Grant",
    title: "Architect"
  },
  {
    quote:
      "I love that Loom & Thread focuses on responsible sourcing without compromising on luxury.",
    name: "Amelia Rhodes",
    title: "Fashion Journalist"
  }
];

export function Testimonials() {
  return (
    <section className="bg-brand py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
            Community
          </p>
          <h2 className="font-display text-3xl sm:text-4xl">Loved by modern minimalists</h2>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              className="rounded-3xl bg-white/10 p-8 backdrop-blur transition hover:bg-white/15"
            >
              <p className="text-lg leading-relaxed">{testimonial.quote}</p>
              <footer className="mt-6">
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-sm text-brand-accent">{testimonial.title}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
