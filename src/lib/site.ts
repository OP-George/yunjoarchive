export type SocialLink = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  accent?: boolean;
};

export type NewsItem = {
  date: string;
  title: string;
  href?: string;
};


export const site = {
  /** 최상단 왼쪽 로고/제목 */
  name: "yunjoarchive",
  role: "Creator",
  location: "Daejeon, KR",
  email: "yunjoarchive@naver.com",
  instagram: "https://instagram.com/yunjoarchive",
  business: {
    name: "윤조아카이브",
    representative: "장윤정",
    registrationNumber: "533-34-01727",
    mailOrderNumber: "2026-대전대덕-0528",
    taxType: "간이과세자",
    postalCode: "34333",
    address: "대전광역시 대덕구 덕암로125번안길 108",
    phone: "010-9619-0413",
    ftcUrl: "https://www.ftc.go.kr/bizCommPop.do?wrkr_no=5333401727",
    hostingProvider: "Vercel Inc.",
  },
  shipping: {
    fee: 3000,
    freeThreshold: 30000,
    dispatch: "결제 확인 후 2~5영업일 이내 발송",
    carrier: "택배",
  },
  intro:
    "좋아하는 것들에 둘러싸인 삶과 그 경험의 중요성을 믿습니다.",
  heroTagline:
    "좋아하는 것들에 둘러싸인 삶과 그 경험의 중요성을 믿습니다.",
  /** 히어로 이미지: `public/hero.jpg`로 바꾸거나 URL 유지 */
  heroImageSrc: "/hero.jpg",
  heroImageAlt: "Warm breakfast table with coffee and natural light",
  nav: [
    { label: "about",   href: "/about" },
    { label: "shop",    href: "/work" },
    { label: "news",    href: "/news" },
    { label: "contact", href: "/contact" },
  ] satisfies NavItem[],
  news: [
    {
      date: "2024.08.18",
      title: "walnut design labo. 1期生募集",
      href: "#",
    },
    {
      date: "2024.03.23",
      title: "2024年度のご依頼受付について",
      href: "#",
    },
  ] satisfies NewsItem[],
  socials: [
    { label: "Instagram", href: "https://instagram.com/yunjoarchive" },
  ] satisfies SocialLink[],
};
