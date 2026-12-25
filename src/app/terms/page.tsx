import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "이용약관",
};

const sectionClass = "space-y-3";
const headingClass = "text-[0.78rem] font-semibold tracking-wide text-foreground";
const bodyClass = "text-[0.72rem] leading-[1.95] text-[color:var(--muted)]";
const listClass = "space-y-1 text-[0.72rem] leading-[1.95] text-[color:var(--muted)]";

export default function TermsPage() {
  const { business } = site;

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
              이용약관
            </h1>
          </div>

          <div className="max-w-2xl pb-20 sm:pb-28">
            <p className={`${bodyClass} mb-10`}>
              본 약관은 {business.name}(이하 &ldquo;판매자&rdquo;)가 운영하는 웹사이트
              (yunjoarchive.com)에서 상품을 판매하고 서비스를 제공하는 조건과 절차를 규정합니다.
              본 약관은 2026년 12월 25일부터 적용됩니다.
            </p>

            <div className="space-y-10">
              <div className={sectionClass}>
                <h2 className={headingClass}>제1조 (목적)</h2>
                <p className={bodyClass}>
                  본 약관은 판매자가 제공하는 상품 판매, 주문, 결제, 배송 및 관련 서비스 이용에
                  있어 판매자와 이용자의 권리, 의무, 책임 사항을 정합니다.
                </p>
              </div>

              <div className={sectionClass}>
                <h2 className={headingClass}>제2조 (정의)</h2>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>&ldquo;이용자&rdquo;란 본 약관에 따라 사이트를 이용하는 회원 및 비회원을 말합니다.</li>
                  <li>&ldquo;상품&rdquo;이란 판매자가 사이트에 게시하여 판매하는 핸드메이드 제품을 말합니다.</li>
                </ul>
              </div>

              <div className={sectionClass}>
                <h2 className={headingClass}>제3조 (약관의 게시와 변경)</h2>
                <p className={bodyClass}>
                  판매자는 본 약관을 사이트 하단에 게시합니다. 약관을 변경할 경우 적용일과
                  변경 사유를 명시하여 공지합니다.
                </p>
              </div>

              <div className={sectionClass}>
                <h2 className={headingClass}>제4조 (상품과 가격)</h2>
                <p className={bodyClass}>
                  상품의 가격, 배송비, 품절 여부는 각 상품 페이지에 표시된 내용을 따릅니다.
                  수공예 상품은 크기, 형태, 색감이 사진과 조금 다를 수 있습니다.
                </p>
              </div>

              <div className={sectionClass}>
                <h2 className={headingClass}>제5조 (주문과 결제)</h2>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>이용자는 비회원으로도 상품을 주문할 수 있습니다.</li>
                  <li>회원은 로그인한 뒤 계정에서 주문 내역을 확인할 수 있습니다.</li>
                  <li>결제 금액은 상품 금액과 배송비를 합한 금액입니다.</li>
                  <li>결제는 판매자가 제공하는 전자결제 수단을 통해 이루어집니다.</li>
                  <li>판매자는 카드번호 등 결제 정보를 직접 저장하지 않습니다.</li>
                </ul>
              </div>

              <div className={sectionClass}>
                <h2 className={headingClass}>제6조 (배송)</h2>
                <p className={bodyClass}>
                  배송 방법, 배송비, 발송 기간은{" "}
                  <Link href="/shipping" className="text-foreground underline underline-offset-2">
                    배송·교환·환불 안내
                  </Link>
                  에 따릅니다.
                </p>
              </div>

              <div className={sectionClass}>
                <h2 className={headingClass}>제7조 (청약철회와 환불)</h2>
                <p className={bodyClass}>
                  이용자는 상품을 받은 날부터 7일 이내에 청약철회를 할 수 있습니다.
                  교환, 반품, 환불의 세부 기준은 배송·교환·환불 안내에 따릅니다.
                </p>
              </div>

              <div className={sectionClass}>
                <h2 className={headingClass}>제8조 (이용자의 의무)</h2>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>타인의 정보를 도용하거나 허위 정보를 입력하지 않습니다.</li>
                  <li>판매자의 지식재산권을 침해하지 않습니다.</li>
                  <li>사이트 운영을 방해하는 행위를 하지 않습니다.</li>
                </ul>
              </div>

              <div className={sectionClass}>
                <h2 className={headingClass}>제9조 (분쟁 해결)</h2>
                <p className={bodyClass}>
                  본 약관은 대한민국 법률에 따라 해석되며, 분쟁이 생기면 서로 성실히 협의합니다.
                </p>
              </div>

              <div className={sectionClass}>
                <h2 className={headingClass}>제10조 (사업자 정보)</h2>
                <ul className={listClass}>
                  <li>상호: {business.name}</li>
                  <li>대표자: {business.representative}</li>
                  <li>사업자등록번호: {business.registrationNumber}</li>
                  <li>통신판매업신고: {business.mailOrderNumber}</li>
                  <li>
                    주소: {business.address} ({business.postalCode})
                  </li>
                  <li>
                    이메일:{" "}
                    <a href={`mailto:${site.email}`} className="text-foreground underline underline-offset-2">
                      {site.email}
                    </a>
                  </li>
                  <li>
                    전화:{" "}
                    <a href={`tel:${business.phone}`} className="text-foreground underline underline-offset-2">
                      {business.phone}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[color:var(--border)] pt-6">
                <p className={bodyClass}>시행일: 2026년 12월 25일</p>
                <div className="mt-4 flex flex-wrap gap-4">
                  <Link href="/privacy" className="text-[0.72rem] text-[color:var(--muted)] hover:text-foreground">
                    개인정보처리방침
                  </Link>
                  <Link href="/shipping" className="text-[0.72rem] text-[color:var(--muted)] hover:text-foreground">
                    배송·교환·환불 안내
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
