"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "요약" },
  { href: "/admin/products", label: "상품" },
  { href: "/admin/customers", label: "고객" },
  { href: "/admin/orders", label: "주문" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  };

  return (
    <div className="min-h-full">
      <header className="border-b border-[color:var(--border)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <p className="text-[0.68rem] lowercase tracking-[0.22em] text-[color:var(--faint)]">
              yunjoarchive
            </p>
            <h1 className="mt-1 font-serif text-[1.7rem] tracking-[0.04em] text-foreground">
              admin
            </h1>
          </div>
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.78rem]">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  pathname === item.href
                    ? "text-foreground"
                    : "text-[color:var(--muted)] hover:text-foreground"
                }
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => void logout()}
              className="text-[color:var(--muted)] hover:text-foreground"
            >
              로그아웃
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        {children}
      </main>
    </div>
  );
}
