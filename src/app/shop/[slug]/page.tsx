import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { FadeImage } from "@/components/fade-image";
import { ProductGallery } from "@/components/product-gallery";
import { ProductPurchase } from "@/components/product-purchase";
import { getCatalog, getProductGallery } from "@/lib/catalog";
import { formatPrice } from "@/lib/price";
import {
  CERAMIC_CARE_NOTES,
  CERAMIC_CARE_TITLE,
  getProductDescription,
  isCeramicProduct,
} from "@/lib/product-copy";
import { site } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  const product = (await getCatalog()).find((p) => p.detailSlug === decoded);
  if (!product || product.hidden) {
    return { title: decoded };
  }
  return {
    title: product.title,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);

  const products = await getCatalog();
  const product = products.find((p) => p.detailSlug === decoded);
  if (!product || product.hidden) notFound();

  const gallery = await getProductGallery(product);
  const mainImage = gallery.main;
  const detailImages = gallery.images;
  const description = getProductDescription(product);
  const ceramic = isCeramicProduct(product);
  const { shipping } = site;

  return (
    <Container>
      <div className="pb-20 pt-10 sm:pb-28 sm:pt-14">
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
          <ProductGallery image={mainImage} title={product.title} />

          <div className="flex flex-col items-center pt-2 text-center md:pt-8">
            <p className="text-[0.68rem] lowercase tracking-[0.22em] text-[color:var(--faint)]">
              {product.category.toLowerCase()}
            </p>
            <h1 className="mt-2 font-serif text-[1.7rem] font-normal tracking-[0.04em] text-foreground sm:text-[2rem]">
              {product.title}
            </h1>
            {formatPrice(product.price) && (
              <p className="mt-3 text-[0.92rem] text-foreground">
                {formatPrice(product.price)}
              </p>
            )}
            <p className="mt-4 text-[0.72rem] leading-[1.8] text-[color:var(--faint)]">
              제조 : {site.business.name} ({site.name})
            </p>
            <p className="mt-2 text-[0.72rem] leading-[1.8] text-[color:var(--muted)]">
              배송비 {shipping.fee.toLocaleString("ko-KR")}원
              <br />
              {shipping.freeThreshold.toLocaleString("ko-KR")}원 이상 구매 시 무료
            </p>
            <ProductPurchase product={product} />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-xl text-center sm:mt-20">
          <p className="text-[0.78rem] leading-[2] text-[color:var(--muted)]">
            {description}
          </p>
          <p className="mt-4 text-[0.72rem] leading-[1.9] text-[color:var(--faint)]">
            * 제작 공정상 크기, 형태, 색감의 차이가 있을 수 있습니다.
            {ceramic ? (
              <>
                <br />
                아래의 구매 전 유의사항을 확인하고 주문해 주세요.
              </>
            ) : null}
          </p>
        </div>

        {detailImages.length > 0 && (
          <div className="mx-auto mt-14 flex max-w-2xl flex-col gap-2 sm:mt-16 sm:gap-3">
            {detailImages.map((src, i) => (
              <FadeImage
                key={src}
                src={src}
                alt={`${product.title} ${i + 1}`}
                priority={i < 1}
              />
            ))}
          </div>
        )}

        <div className="mx-auto mt-16 max-w-xl space-y-8 text-[0.75rem] leading-[1.95] text-[color:var(--muted)] sm:mt-20">
          <p className="font-serif text-[0.95rem] tracking-[0.08em] text-[color:var(--faint)]">
            notice
          </p>

          {ceramic ? (
            <section className="space-y-2">
              <h2 className="text-[0.78rem] text-foreground">{CERAMIC_CARE_TITLE}</h2>
              {CERAMIC_CARE_NOTES.map((note) => (
                <p key={note}>* {note}</p>
              ))}
            </section>
          ) : null}

          <section className="space-y-2">
            <h2 className="text-[0.78rem] text-foreground">배송 안내</h2>
            <p>* {shipping.carrier}로 배송됩니다.</p>
            <p>
              * 배송비는 {shipping.fee.toLocaleString("ko-KR")}원이며,{" "}
              {shipping.freeThreshold.toLocaleString("ko-KR")}원 이상 구매 시 무료입니다.
            </p>
            <p>* {shipping.dispatch}</p>
            <p>* 제주 및 도서산간 지역은 추가 배송비가 발생할 수 있습니다.</p>
          </section>

          <section className="space-y-2">
            <h2 className="text-[0.78rem] text-foreground">교환 및 반품 안내</h2>
            <p>* 상품을 받은 날부터 7일 이내에 청약철회를 요청할 수 있습니다.</p>
            <p>* 단순 변심으로 인한 교환·반품 시 왕복 배송비는 구매자가 부담합니다.</p>
            <p>* 상품 하자 또는 오배송의 경우 배송비는 윤조아카이브가 부담합니다.</p>
            <p>
              * 자세한 내용은{" "}
              <Link href="/shipping" className="underline underline-offset-2 hover:text-foreground">
                배송·교환·환불 안내
              </Link>
              를 확인해 주세요.
            </p>
          </section>
        </div>
      </div>
    </Container>
  );
}
