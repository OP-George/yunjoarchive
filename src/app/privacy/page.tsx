import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보처리방침",
};

const sectionClass = "space-y-3";
const headingClass =
  "text-[0.78rem] font-semibold tracking-wide text-foreground";
const bodyClass =
  "text-[0.72rem] leading-[1.95] text-[color:var(--muted)]";
const listClass =
  "space-y-1 text-[0.72rem] leading-[1.95] text-[color:var(--muted)]";

export default function PrivacyPage() {
  return (
    <div className="min-h-full">
      <SiteHeader />

      <main>
        <Container>
          {/* 페이지 헤더 */}
          <div className="py-10 sm:py-14">
            <div className="space-y-1">
              <p className="text-[0.68rem] lowercase tracking-[0.22em] text-[color:var(--faint)]">
                yunjoarchive
              </p>
              <h1 className="text-[2rem] font-semibold tracking-[-0.03em] text-foreground sm:text-[2.6rem]">
                개인정보처리방침
              </h1>
            </div>
          </div>

          {/* 본문 */}
          <div className="max-w-2xl pb-20 sm:pb-28">
            <div className="mb-10 space-y-2">
              <p className={bodyClass}>
                yunjoarchive(이하 &ldquo;운영자&rdquo;)는 이용자의 개인정보를 중요하게 생각하며,
                「개인정보 보호법」 및 관련 법령을 준수합니다. 본 방침은 2026년 12월 25일부터 시행됩니다.
              </p>
            </div>

            <div className="space-y-10">

              {/* 1 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>1. 개인정보의 처리 목적</h2>
                <p className={bodyClass}>
                  운영자는 다음의 목적을 위하여 개인정보를 처리합니다. 처리한 개인정보는 다음의
                  목적 이외의 용도로는 이용되지 않으며, 목적이 변경될 시에는 사전 동의를 구할
                  예정입니다.
                </p>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>문의 접수 및 답변 회신</li>
                  <li>회원 가입, 로그인, 주문 내역 확인</li>
                  <li>상품 주문, 결제, 배송, 교환·환불 처리</li>
                  <li>제품 구매 상담 및 제작 의뢰 처리</li>
                  <li>협업·파트너십 제안 검토 및 회신</li>
                </ul>
              </div>

              {/* 2 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>2. 수집하는 개인정보의 항목</h2>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>문의: 이름, 이메일 주소, 문의 내용</li>
                  <li>회원: 이름, 이메일 주소, 비밀번호</li>
                  <li>주문·배송: 이름, 연락처, 이메일, 주소, 주문 상품, 결제 금액</li>
                  <li>선택 항목: 회사명, 전화번호, SNS 계정, 배송 메모</li>
                </ul>
                <p className={bodyClass}>
                  결제 과정에서 카드번호 등 결제 정보는 전자결제대행사(PG)가 처리하며,
                  운영자는 카드번호를 직접 저장하지 않습니다.
                </p>
              </div>

              {/* 3 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>3. 개인정보의 처리 및 보유 기간</h2>
                <p className={bodyClass}>
                  문의 정보는 처리 완료 후 <strong className="font-medium text-foreground">3개월 이내</strong>에 파기합니다.
                  회원 정보는 회원 탈퇴 시까지 보관하며, 주문·결제·배송 정보는 관련 법령에서 정한 기간 동안 보관합니다.
                </p>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>계약 또는 청약철회 등에 관한 기록: 5년</li>
                  <li>대금결제 및 재화 등의 공급에 관한 기록: 5년</li>
                  <li>소비자 불만 또는 분쟁 처리에 관한 기록: 3년</li>
                </ul>
              </div>

              {/* 4 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>4. 개인정보의 제3자 제공</h2>
                <p className={bodyClass}>
                  운영자는 이용자의 개인정보를 원칙적으로 외부에 제공하지 않습니다. 단, 이용자의
                  동의가 있거나 법령의 규정에 의한 경우에는 예외로 합니다. 상품 배송을 위해
                  택배사에 받는 분 이름, 연락처, 주소를 제공합니다.
                </p>
              </div>

              {/* 5 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>5. 개인정보처리의 위탁</h2>
                <p className={bodyClass}>
                  운영자는 원활한 서비스 제공을 위해 아래와 같이 개인정보 처리 업무를 위탁하고 있습니다.
                  국외 사업자에게 위탁·보관하는 내용은 제6조에서 따로 안내합니다.
                </p>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>Web3Creative (Web3Forms, web3forms.com) — 문의 접수 내용의 이메일 전송 처리</li>
                  <li>Vercel Inc. — 웹사이트 호스팅 및 서비스 운영</li>
                  <li>Databricks, Inc. (Neon) — 회원 정보와 주문 정보의 보관 및 조회 처리</li>
                  <li>전자결제대행사(PG): 결제 승인 및 결제 정보 처리. 계약 후 해당 업체명을 게시합니다.</li>
                </ul>
                <p className={bodyClass}>
                  위탁 업체가 개인정보를 안전하게 처리하도록 필요한 사항을 규정하고 있으며,
                  위탁 업무 종료 시 즉시 파기하도록 하고 있습니다.
                </p>
              </div>

              {/* 6 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>6. 개인정보의 국외 이전</h2>
                <p className={bodyClass}>
                  운영자는 회원 가입, 로그인, 주문 내역 확인, 상품 주문·배송, 문의 회신 등
                  이용자와의 계약 체결 및 이행에 필요한 범위에서 개인정보를 국외로 처리위탁·보관합니다.
                  법적 근거는 「개인정보 보호법」 제28조의8 제1항 제3호입니다.
                  클라우드 서비스 이용으로 여러 국가에서 처리될 수 있어, 해당 국가를 함께 적습니다.
                </p>

                <div className="space-y-2 pt-2">
                  <h3 className={headingClass}>가. Databricks, Inc. (Neon)</h3>
                  <ul className={`${listClass} list-disc pl-5`}>
                    <li>이전 유형: 처리위탁 및 보관</li>
                    <li>이전 항목: 회원 이름, 이메일 주소, 암호화된 비밀번호, 주문·배송 정보(이름, 연락처, 이메일, 주소, 주문 상품, 결제 금액, 배송 메모)</li>
                    <li>이전 국가: 싱가포르(데이터베이스 보관), 미국(운영사 소재지 및 기술 지원 과정에서의 접근)</li>
                    <li>이전 시기 및 방법: 회원 가입, 로그인, 주문 접수 시점에 정보통신망을 통해 암호화하여 전송·보관</li>
                    <li>이전받는 자: Databricks, Inc. (Neon) / One Sansome St., Suite 2900, San Francisco, CA 94104, USA / privacy@databricks.com</li>
                    <li>이용 목적: 회원 인증, 주문 정보 보관 및 주문 내역 확인</li>
                    <li>보유·이용 기간: 회원 탈퇴 또는 관련 법령에서 정한 주문 정보 보유 기간이 끝날 때까지. 위탁 계약 종료 시 파기</li>
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <h3 className={headingClass}>나. Vercel Inc.</h3>
                  <ul className={`${listClass} list-disc pl-5`}>
                    <li>이전 유형: 처리위탁</li>
                    <li>이전 항목: 서비스 이용 과정에서 처리되는 회원 정보, 주문·배송 정보, 문의 정보, 접속 기록</li>
                    <li>이전 국가: 미국(서버 운영), 및 Vercel의 글로벌 콘텐츠 전송 과정에서 경유하는 국가</li>
                    <li>이전 시기 및 방법: 웹사이트 이용, 회원 가입, 로그인, 주문, 문의 시점에 정보통신망을 통해 암호화하여 전송</li>
                    <li>이전받는 자: Vercel Inc. / 440 N Barranca Ave #4133, Covina, CA 91723, USA / privacy@vercel.com</li>
                    <li>이용 목적: 웹사이트 호스팅, 서비스 운영, 장애 대응</li>
                    <li>보유·이용 기간: 위탁 계약 종료 시까지. 서비스 운영에 필요한 기간 동안 보유</li>
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <h3 className={headingClass}>다. Web3Creative (Web3Forms)</h3>
                  <ul className={`${listClass} list-disc pl-5`}>
                    <li>이전 유형: 처리위탁</li>
                    <li>이전 항목: 문의자 이름, 이메일 주소, 문의 내용, 전송 과정에서 생성되는 접속 기록</li>
                    <li>이전 국가: 인도(운영사 소재지), 미국, 독일·핀란드 등 유럽연합, 및 콘텐츠 전송망이 운영되는 국가</li>
                    <li>이전 시기 및 방법: 문의 양식 제출 시점에 정보통신망을 통해 암호화하여 전송</li>
                    <li>이전받는 자: Web3Creative (Web3Forms) / Palakkad, Kerala, India / support@web3forms.com</li>
                    <li>이용 목적: 문의 접수 내용의 전달 및 회신 처리</li>
                    <li>보유·이용 기간: 문의 처리 완료 후 운영자 보유 기간에 따르며, 수탁 업체는 기본 보관 기간 또는 위탁 계약 종료 시 파기</li>
                  </ul>
                </div>

                <p className={bodyClass}>
                  이용자는 국외 이전을 거부할 수 있습니다. 거부는{" "}
                  <a href={`mailto:${site.email}`} className="link-underline text-foreground">
                    {site.email}
                  </a>
                  {" "}
                  또는{" "}
                  <a href={`tel:${site.business.phone}`} className="link-underline text-foreground">
                    {site.business.phone}
                  </a>
                  {" "}
                  로 요청하거나, 회원 탈퇴를 요청하는 방법으로 할 수 있습니다.
                  다만 국외 이전은 회원 서비스와 웹사이트 주문·문의 처리에 필요하므로,
                  거부하시면 회원 가입, 로그인, 주문 내역 확인, 웹사이트를 통한 주문 및 문의 접수가 제한됩니다.
                </p>
              </div>

              {/* 7 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>7. 이용자의 권리와 행사 방법</h2>
                <p className={bodyClass}>
                  이용자는 언제든지 아래 권리를 행사할 수 있습니다.
                </p>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>개인정보 열람 요청</li>
                  <li>개인정보 정정·삭제 요청</li>
                  <li>개인정보 처리 정지 요청</li>
                </ul>
                <p className={bodyClass}>
                  권리 행사는 아래 개인정보 보호책임자에게 이메일로 요청하실 수 있으며,
                  요청일로부터 10일 이내에 조치 결과를 안내드립니다.
                </p>
              </div>

              {/* 8 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>8. 개인정보의 파기</h2>
                <p className={bodyClass}>
                  보유 기간이 경과하거나 처리 목적이 달성된 경우 지체 없이 파기합니다.
                </p>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>전자적 파일 형태: 복원이 불가능한 방법으로 영구 삭제</li>
                  <li>종이 문서: 분쇄 또는 소각</li>
                </ul>
              </div>

              {/* 9 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>9. 개인정보 보호책임자</h2>
                <ul className={`${listClass}`}>
                  <li>상호: {site.business.name}</li>
                  <li>이름: {site.business.representative}</li>
                  <li>사업자등록번호: {site.business.registrationNumber}</li>
                  <li>통신판매업신고: {site.business.mailOrderNumber}</li>
                  <li>
                    주소: {site.business.address} ({site.business.postalCode})
                  </li>
                  <li>
                    전화:{" "}
                    <a
                      href={`tel:${site.business.phone}`}
                      className="link-underline text-foreground"
                    >
                      {site.business.phone}
                    </a>
                  </li>
                  <li>
                    이메일:{" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="link-underline text-foreground"
                    >
                      {site.email}
                    </a>
                  </li>
                </ul>
                <p className={bodyClass}>
                  개인정보 관련 문의, 불만 처리, 피해 구제 등에 관한 사항은 위 담당자에게
                  문의해 주시기 바랍니다.
                </p>
              </div>

              {/* 10 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>10. 개인정보의 안전성 확보 조치</h2>
                <p className={bodyClass}>
                  운영자는 개인정보 보호를 위해 해킹 방지 및 백신 프로그램을 이용하고 있으며,
                  비밀번호 등을 통해 접근 권한을 제한적으로 관리하고 있습니다.
                </p>
              </div>

              {/* 11 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>11. 쿠키(Cookie) 운용에 관한 사항</h2>
                <p className={bodyClass}>
                  운영자는 광고 목적의 쿠키를 사용하지 않습니다. 로그인 유지를 위해 세션 쿠키를
                  사용하고, 장바구니와 주문 확인을 위해 브라우저의 로컬 저장소와 세션 저장소를
                  사용합니다. 이용자가 브라우저 데이터를 삭제하면 해당 정보도 함께 삭제됩니다.
                </p>
              </div>

              {/* 12 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>12. 개인정보 처리방침의 변경</h2>
                <p className={bodyClass}>
                  본 방침은 법령·정책의 변경이나 내부 방침에 따라 개정될 수 있습니다.
                  변경 시 웹사이트를 통해 공지하며, 변경 효력은 공지일로부터 발생합니다.
                </p>
              </div>

              {/* 13 */}
              <div className={sectionClass}>
                <h2 className={headingClass}>13. 권익 침해 구제 방법</h2>
                <p className={bodyClass}>
                  개인정보 침해로 인한 구제를 받기 위하여 아래 기관에 분쟁 해결이나 상담 등을
                  신청할 수 있습니다.
                </p>
                <ul className={`${listClass} list-disc pl-5`}>
                  <li>개인정보 침해신고센터: privacy.kisa.or.kr / 국번 없이 118</li>
                  <li>개인정보 분쟁조정위원회: kopico.go.kr / 1833-6972</li>
                  <li>대검찰청 사이버범죄수사단: 02-3480-3573</li>
                  <li>경찰청 사이버안전국: cyberbureau.police.go.kr / 국번 없이 182</li>
                </ul>
              </div>

              <div className="border-t border-[color:var(--border)] pt-6">
                <p className={bodyClass}>
                  시행일: 2026년 12월 25일
                </p>
                <div className="mt-4 flex flex-wrap gap-4">
                  <Link
                    href="/terms"
                    className="text-[0.72rem] text-[color:var(--muted)] hover:text-foreground"
                  >
                    이용약관
                  </Link>
                  <Link
                    href="/shipping"
                    className="text-[0.72rem] text-[color:var(--muted)] hover:text-foreground"
                  >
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
