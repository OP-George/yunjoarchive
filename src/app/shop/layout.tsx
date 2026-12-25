import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WorkLayoutHeader } from "@/components/work-layout-header";
import { getCatalog } from "@/lib/catalog";
import { isListedProduct } from "@/lib/products";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const products = (await getCatalog()).filter(isListedProduct);

  return (
    <div className="min-h-full">
      <SiteHeader />
      <main>
        <Suspense>
          <WorkLayoutHeader products={products} />
        </Suspense>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
