"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "로그인에 실패했습니다.");
        return;
      }
      router.replace("/admin");
    } catch {
      setError("로그인에 실패했습니다.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md px-5 py-20">
      <p className="text-[0.68rem] lowercase tracking-[0.22em] text-[color:var(--faint)]">
        yunjoarchive
      </p>
      <h1 className="mt-2 font-serif text-[1.8rem] tracking-[0.04em]">admin</h1>
      <form onSubmit={onSubmit} className="mt-10 space-y-4">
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
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
          />
        </label>
        {error ? (
          <p className="text-[0.75rem] text-[color:var(--muted)]">{error}</p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="bg-foreground px-5 py-2.5 text-[0.78rem] tracking-[0.04em] text-white disabled:opacity-40"
        >
          로그인
        </button>
      </form>
    </div>
  );
}
