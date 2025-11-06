export function Newsletter() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-slate-200 bg-brand-light/60 px-6 py-14 text-center sm:px-16">
        <h2 className="font-display text-3xl text-brand sm:text-4xl">
          Join the Loom &amp; Thread circle
        </h2>
        <p className="mt-3 text-slate-600">
          Be the first to know about new releases, styling workshops, and private client
          previews.
        </p>
        <form className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="h-12 w-full rounded-full border border-slate-300 bg-white px-5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 sm:w-72"
          />
          <button
            type="submit"
            className="h-12 rounded-full bg-brand px-8 text-sm font-semibold text-white transition hover:bg-slate-900"
          >
            Subscribe
          </button>
        </form>
        <p className="mt-3 text-xs text-slate-500">
          We respect your inbox. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
