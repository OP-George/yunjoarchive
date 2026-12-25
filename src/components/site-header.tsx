"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { useAuth } from "@/components/auth-provider";
import { useCart } from "@/components/cart-provider";

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const tone = overlay ? "text-white" : "text-foreground";
  const { count } = useCart();
  const { user } = useAuth();

  return (
    <header
      className={
        overlay
          ? "absolute inset-x-0 top-0 z-30"
          : "bg-background"
      }
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-5 pt-8 sm:px-8 sm:pt-10">
        <Link
          href="/"
          className={`font-serif text-[1.65rem] font-normal tracking-[0.04em] sm:text-[1.9rem] ${tone}`}
        >
          {site.name}
        </Link>

        <div className="relative mt-5 flex w-full flex-col items-center gap-3 sm:mt-6 sm:min-h-6 sm:flex-row sm:justify-end">
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
            {site.nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[0.78rem] lowercase tracking-[0.04em] transition-opacity hover:opacity-55 ${tone}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="relative z-10 flex items-center gap-4">
            <Link
              href={user ? "/account" : "/login"}
              className={`text-[0.78rem] lowercase tracking-[0.04em] transition-opacity hover:opacity-55 ${tone}`}
            >
              {user ? "account" : "login"}
            </Link>
            <Link
              href="/cart"
              className={`text-[0.78rem] lowercase tracking-[0.04em] transition-opacity hover:opacity-55 ${tone}`}
            >
              cart{count > 0 ? ` ${count}` : ""}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
