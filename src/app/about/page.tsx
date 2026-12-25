import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AboutContent, type AboutProduct } from "@/components/about-content";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "about",
};

function aboutProduct(detailSlug: string): AboutProduct {
  const product = getProducts().find((item) => item.detailSlug === detailSlug);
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

export default function AboutPage() {
  return (
    <div className="min-h-full">
      <SiteHeader />
      <main>
        <AboutContent
          lotus={aboutProduct("연잎 인센스 홀더")}
          plate={aboutProduct("마지막 여름 플레이트")}
          beach={aboutProduct("여름 바다 비누받침")}
          mug={aboutProduct("고블렛 핸들 머그")}
          bowl={aboutProduct("올리브 도트 샐러드 볼")}
          vase={aboutProduct("미니 화병 인센스 홀더")}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
