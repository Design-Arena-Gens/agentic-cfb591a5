import Link from "next/link";

const footerLinks = [
  {
    title: "Shop",
    links: [
      { label: "New Arrivals", href: "#new-arrivals" },
      { label: "Women", href: "#women" },
      { label: "Men", href: "#men" },
      { label: "Accessories", href: "#accessories" }
    ]
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "#" },
      { label: "Sustainability", href: "#" },
      { label: "Editorial", href: "#" },
      { label: "Careers", href: "#" }
    ]
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "#" },
      { label: "Shipping & Returns", href: "#" },
      { label: "Gift Cards", href: "#" },
      { label: "FAQs", href: "#" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[2fr,1fr,1fr,1fr]">
        <div>
          <h3 className="font-display text-2xl text-brand">Loom &amp; Thread</h3>
          <p className="mt-3 text-sm text-slate-600">
            Modern wardrobes built on timeless silhouettes, responsible sourcing, and
            unparalleled comfort.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            © {new Date().getFullYear()} Loom &amp; Thread. All rights reserved.
          </p>
        </div>
        {footerLinks.map((column) => (
          <div key={column.title}>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              {column.title}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-brand">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
