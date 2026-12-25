"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useAuth } from "@/components/auth-provider";

export default function SignupPage() {
  const router = useRouter();
  const { refresh } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "회원가입에 실패했습니다.");
        return;
      }
      await refresh();
      router.push("/account");
    } catch {
      setError("회원가입에 실패했습니다.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="min-h-full">
      <SiteHeader />
      <main className="mx-auto w-full max-w-md px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="font-serif text-[1.8rem] tracking-[0.04em] text-foreground">
          signup
        </h1>
        <form onSubmit={onSubmit} className="mt-10 space-y-4">
          <label className="block text-[0.75rem] text-[color:var(--muted)]">
            이름
            <input
              required
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
            />
          </label>
          <label className="block text-[0.75rem] text-[color:var(--muted)]">
            이메일
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
            />
          </label>
          <label className="block text-[0.75rem] text-[color:var(--muted)]">
            비밀번호
            <input
              required
              minLength={8}
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
            />
          </label>
          <p className="text-[0.72rem] leading-[1.7] text-[color:var(--faint)]">
            가입하면{" "}
            <Link href="/terms" className="underline underline-offset-2">
              이용약관
            </Link>
            과{" "}
            <Link href="/privacy" className="underline underline-offset-2">
              개인정보처리방침
            </Link>
            에 동의하게 됩니다.
          </p>
          {error ? (
            <p className="text-[0.75rem] text-[color:var(--muted)]">{error}</p>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            className="bg-foreground px-5 py-2.5 text-[0.78rem] tracking-[0.04em] text-white disabled:opacity-40"
          >
            회원가입
          </button>
        </form>
        <p className="mt-8 text-[0.75rem] text-[color:var(--muted)]">
          이미 계정이 있으신가요?{" "}
          <Link href="/login" className="text-foreground underline underline-offset-2">
            로그인
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
