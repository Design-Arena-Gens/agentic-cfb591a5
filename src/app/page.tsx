import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CategoryHighlights } from "@/components/CategoryHighlights";
import { CategoryRail } from "@/components/CategoryRail";
import { NewArrivals } from "@/components/NewArrivals";
import { ProductCollection } from "@/components/ProductCollection";
import { Testimonials } from "@/components/Testimonials";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CategoryHighlights />
      <CategoryRail category="Women" />
      <CategoryRail category="Men" />
      <CategoryRail category="Accessories" />
      <NewArrivals />
      <ProductCollection />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}
