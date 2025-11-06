import Link from "next/link";

const navLinks = [
  { label: "Women", href: "#women" },
  { label: "Men", href: "#men" },
  { label: "Accessories", href: "#accessories" },
  { label: "Collections", href: "#collections" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-display text-2xl text-brand">
          Loom &amp; Thread
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((item) => (
            <Link key={item.label} href={item.href} className="hover:text-brand">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button className="hidden sm:inline-flex h-10 items-center rounded-full border border-slate-300 px-4 text-sm font-medium hover:border-brand hover:text-brand">
            Sign in
          </button>
          <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 hover:border-brand">
            <span className="sr-only">Shopping bag</span>
            <svg
              className="h-5 w-5 text-slate-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2m0 0h13.2l.4-2m-13.6 2 1.8 12h10.8l1.8-12m-12.6 0L9 3m6 0 1.2 2"
              />
            </svg>
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-xs text-white">
              2
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
