import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "배송·교환·환불 안내",
};

const sectionClass = "space-y-3";
const headingClass = "text-[0.78rem] font-semibold tracking-wide text-foreground";
const bodyClass = "text-[0.72rem] leading-[1.95] text-[color:var(--muted)]";
const listClass = "space-y-1 text-[0.72rem] leading-[1.95] text-[color:var(--muted)]";

export default function ShippingPage() {
  const { business, shipping } = site;

  return (
    <div className="min-h-full">
      <SiteHeader />
      <main>
        <Container>
          <div className="py-10 sm:py-14">
            <p className="text-[0.68rem] lowercase tracking-[0.22em] text-[color:var(--faint)]">
              yunjoarchive
            </p>
            <h1 className="mt-1 text-[2rem] font-semibold tracking-[-0.03em] text-foreground sm:text-[2.6rem]">
              배송·교환·환불 안내
            </h1>
          </div>

          <div className="max-w-2xl space-y-10 pb-20 sm:pb-28">
            <div className={sectionClass}>
              <h2 className={headingClass}>배송 안내</h2>
              <ul className={`${listClass} list-disc pl-5`}>
                <li>배송 방법: {shipping.carrier}</li>
                <li>배송비: {shipping.fee.toLocaleString("ko-KR")}원</li>
                <li>
                  {shipping.freeThreshold.toLocaleString("ko-KR")}원 이상 구매 시 무료배송
                </li>
                <li>발송 기간: {shipping.dispatch}</li>
                <li>배송 지역: 대한민국 전 지역</li>
                <li>제주 및 도서산간 지역은 추가 배송비가 발생할 수 있으며, 주문 확인 후 안내합니다.</li>
              </ul>
            </div>

            <div className={sectionClass}>
              <h2 className={headingClass}>청약철회</h2>
              <p className={bodyClass}>
                이용자는 상품을 받은 날부터 7일 이내에 청약철회를 요청할 수 있습니다.
                전자상거래 등에서의 소비자보호에 관한 법률에서 정한 기준을 따릅니다.
              </p>
            </div>

            <div className={sectionClass}>
              <h2 className={headingClass}>교환·반품이 제한되는 경우</h2>
              <ul className={`${listClass} list-disc pl-5`}>
                <li>이용자의 책임으로 상품이 멸실되거나 훼손된 경우</li>
                <li>사용 또는 일부 소비로 상품 가치가 현저히 감소한 경우</li>
                <li>시간이 지나 다시 판매하기 곤란할 정도로 상품 가치가 감소한 경우</li>
                <li>복제 가능한 상품의 포장을 훼손한 경우</li>
              </ul>
              <p className={bodyClass}>
                수공예 도자기는 제작 과정에서 크기, 형태, 유약 흐름이 조금씩 다를 수 있으며
                이는 불량이 아닙니다.
              </p>
            </div>

            <div className={sectionClass}>
              <h2 className={headingClass}>반품 배송비</h2>
              <ul className={`${listClass} list-disc pl-5`}>
                <li>단순 변심: 왕복 배송비는 이용자가 부담합니다.</li>
                <li>상품 하자 또는 오배송: 배송비는 윤조아카이브가 부담합니다.</li>
              </ul>
            </div>

            <div className={sectionClass}>
              <h2 className={headingClass}>환불 처리</h2>
              <p className={bodyClass}>
                반환된 상품을 확인한 날부터 3영업일 이내에 환불 절차를 진행합니다.
                신용카드 결제는 카드사 정책에 따라 취소 반영까지 며칠이 더 걸릴 수 있습니다.
              </p>
            </div>

            <div className={sectionClass}>
              <h2 className={headingClass}>신청 방법</h2>
              <p className={bodyClass}>
                교환·반품·환불은 주문번호와 함께 이메일로 요청해 주세요.
                반품 주소는 {business.address} ({business.postalCode})입니다.
              </p>
              <p className={bodyClass}>
                이메일:{" "}
                <a href={`mailto:${site.email}`} className="text-foreground underline underline-offset-2">
                  {site.email}
                </a>
              </p>
              <p className={bodyClass}>
                전화:{" "}
                <a href={`tel:${business.phone}`} className="text-foreground underline underline-offset-2">
                  {business.phone}
                </a>
              </p>
            </div>

            <div className="border-t border-[color:var(--border)] pt-6">
              <Link
                href="/shop"
                className="text-[0.72rem] lowercase tracking-wide text-[color:var(--muted)] hover:text-foreground"
              >
                ← shop
              </Link>
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
