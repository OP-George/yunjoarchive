import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AboutContent, type AboutProduct } from "@/components/about-content";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "about",
};

async function aboutProduct(detailSlug: string): Promise<AboutProduct> {
  const product = (await getCatalog()).find((item) => item.detailSlug === detailSlug);
  if (!product) {
    throw new Error(`about 제품이 카탈로그에 없습니다: ${detailSlug}`);
  }

  return {
    title: product.title,
    category: product.category.toLowerCase(),
    imageSrc: product.imageSrc,
    href: `/shop/${encodeURIComponent(product.detailSlug)}`,
  };
}

export default async function AboutPage() {
  return (
    <div className="min-h-full">
      <SiteHeader />
      <main>
        <AboutContent
          lotus={await aboutProduct("연잎 인센스 홀더")}
          plate={await aboutProduct("마지막 여름 플레이트")}
          beach={await aboutProduct("여름 바다 비누받침")}
          mug={await aboutProduct("고블렛 핸들 머그")}
          bowl={await aboutProduct("올리브 도트 샐러드 볼")}
          vase={await aboutProduct("미니 화병 인센스 홀더")}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
