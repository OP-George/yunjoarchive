import { Suspense } from "react";
import { LoginForm } from "@/components/login-form";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function LoginPage() {
  return (
    <div className="min-h-full">
      <SiteHeader />
      <main className="mx-auto w-full max-w-md px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="font-serif text-[1.8rem] tracking-[0.04em] text-foreground">
          login
        </h1>
        <Suspense
          fallback={
            <p className="mt-10 text-[0.8rem] text-[color:var(--muted)]">
              불러오는 중입니다.
            </p>
          }
        >
          <LoginForm />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
