import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  const { business } = site;

  return (
    <footer>
      <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16">
        <div className="flex justify-center">
          <Link href="/" className="shrink-0" aria-label={site.name}>
            <Image
              src="/logo.jpg"
              alt="yunjoarchive"
              width={72}
              height={72}
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
          </Link>
        </div>

        <nav className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[0.72rem] text-[color:var(--muted)]">
          <Link href="/about" className="lowercase transition-colors hover:text-foreground">
            about
          </Link>
          <Link href="/work" className="lowercase transition-colors hover:text-foreground">
            shop
          </Link>
          <Link href="/news" className="lowercase transition-colors hover:text-foreground">
            news
          </Link>
          <Link href="/contact" className="lowercase transition-colors hover:text-foreground">
            contact
          </Link>
          <Link href="/terms" className="transition-colors hover:text-foreground">
            이용약관
          </Link>
          <Link href="/privacy" className="transition-colors hover:text-foreground">
            개인정보처리방침
          </Link>
          <Link href="/shipping" className="transition-colors hover:text-foreground">
            배송·교환·환불
          </Link>
          <a
            href={business.ftcUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            사업자정보확인
          </a>
        </nav>

        <div className="mt-5 space-y-1 text-center text-[0.68rem] leading-relaxed text-[color:var(--faint)]">
          <p>
            상호: {business.name}
            {" | "}
            대표: {business.representative}
            {" | "}
            개인정보관리책임자: {business.representative}
            {" | "}
            이메일:{" "}
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-foreground">
              {site.email}
            </a>
            {" | "}
            전화:{" "}
            <a href={`tel:${business.phone}`} className="transition-colors hover:text-foreground">
              {business.phone}
            </a>
          </p>
          <p>
            주소: {business.address} ({business.postalCode})
            {" | "}
            사업자등록번호:{" "}
            <a
              href={business.ftcUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              {business.registrationNumber}
            </a>
            {" | "}
            통신판매: {business.mailOrderNumber}
            {" | "}
            호스팅 제공자: {business.hostingProvider}
          </p>
        </div>

        <p className="mt-6 text-center text-[0.68rem] lowercase text-[color:var(--faint)]">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
