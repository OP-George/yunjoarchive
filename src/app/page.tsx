import { HeroSection } from "@/components/hero-section";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HomeShop } from "@/components/home-shop";
import { getCatalog } from "@/lib/catalog";
import { isListedProduct } from "@/lib/products";

export default async function Home() {
  const products = (await getCatalog()).filter(isListedProduct);

  return (
    <div className="min-h-full">
      <main id="top" className="relative">
        <SiteHeader overlay />
        <HeroSection />
        <HomeShop items={products} />
      </main>

      <SiteFooter />
    </div>
  );
}
