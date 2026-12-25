"use client";

import { FormEvent, useMemo, useState } from "react";
import { type ShopItem } from "@/lib/products";
import { formatPrice } from "@/lib/price";

const EMPTY = {
  title: "",
  category: "Object",
  imageName: "",
  detailSlug: "",
  description: "",
  price: "",
  soldOut: false,
  featured: false,
};

export function AdminProducts({ initial }: { initial: ShopItem[] }) {
  const [products, setProducts] = useState(initial);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const editing = useMemo(
    () => products.find((item) => item.id === editingId) ?? null,
    [editingId, products]
  );

  const startEdit = (item: ShopItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      imageName: item.imageName,
      detailSlug: item.detailSlug,
      description: item.description ?? "",
      price: item.price != null ? String(item.price) : "",
      soldOut: item.soldOut,
      featured: item.featured,
    });
    setError("");
  };

  const startNew = () => {
    setEditingId("new");
    setForm(EMPTY);
    setError("");
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");
    const payload = {
      title: form.title,
      category: form.category,
      imageName: form.imageName,
      detailSlug: form.detailSlug,
      description: form.description,
      price: form.price.trim() ? Number(form.price) : null,
      soldOut: form.soldOut,
      featured: form.featured,
    };

    try {
      const response = await fetch(
        editingId === "new" ? "/api/admin/products" : `/api/admin/products/${editingId}`,
        {
          method: editingId === "new" ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = (await response.json()) as { product?: ShopItem; error?: string };
      if (!response.ok || !data.product) {
        setError(data.error ?? "저장하지 못했습니다.");
        return;
      }
      setProducts((current) => {
        const next = current.filter((item) => item.id !== data.product!.id);
        return [...next, data.product!].sort((a, b) => a.id - b.id);
      });
      setEditingId(null);
    } catch {
      setError("저장하지 못했습니다.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[1.05rem]">상품 관리</h2>
        <button
          type="button"
          onClick={startNew}
          className="bg-foreground px-4 py-2 text-[0.75rem] text-white"
        >
          상품 추가
        </button>
      </div>

      {editingId ? (
        <form onSubmit={onSubmit} className="space-y-3 border border-[color:var(--border)] p-5">
          <p className="text-[0.78rem] text-[color:var(--muted)]">
            {editingId === "new" ? "새 상품" : `${editing?.title ?? ""} 수정`}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-[0.72rem] text-[color:var(--muted)]">
              제품명
              <input
                required
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
              />
            </label>
            <label className="text-[0.72rem] text-[color:var(--muted)]">
              카테고리
              <select
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
                className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
              >
                <option>Object</option>
                <option>Tableware</option>
                <option>Pot</option>
              </select>
            </label>
            <label className="text-[0.72rem] text-[color:var(--muted)]">
              이미지 파일명
              <input
                required
                value={form.imageName}
                onChange={(event) => setForm({ ...form, imageName: event.target.value })}
                className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
              />
            </label>
            <label className="text-[0.72rem] text-[color:var(--muted)]">
              상세 주소
              <input
                required
                value={form.detailSlug}
                onChange={(event) => setForm({ ...form, detailSlug: event.target.value })}
                className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
              />
            </label>
            <label className="text-[0.72rem] text-[color:var(--muted)]">
              가격
              <input
                value={form.price}
                onChange={(event) => setForm({ ...form, price: event.target.value })}
                className="mt-1 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
              />
            </label>
            <label className="text-[0.72rem] text-[color:var(--muted)] sm:col-span-2">
              설명
              <textarea
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
                className="mt-1 min-h-24 w-full border border-[color:var(--border)] bg-transparent px-3 py-2 text-[0.82rem] text-foreground outline-none"
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-4 text-[0.75rem]">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.soldOut}
                onChange={(event) => setForm({ ...form, soldOut: event.target.checked })}
              />
              품절
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => setForm({ ...form, featured: event.target.checked })}
              />
              메인 노출
            </label>
          </div>
          {error ? <p className="text-[0.75rem] text-[color:var(--muted)]">{error}</p> : null}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={pending}
              className="bg-foreground px-4 py-2 text-[0.75rem] text-white disabled:opacity-40"
            >
              저장
            </button>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="text-[0.75rem] text-[color:var(--muted)]"
            >
              취소
            </button>
          </div>
        </form>
      ) : null}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-[0.78rem]">
          <thead className="text-[color:var(--muted)]">
            <tr className="border-b border-[color:var(--border)]">
              <th className="py-2 font-normal">제품명</th>
              <th className="py-2 font-normal">카테고리</th>
              <th className="py-2 font-normal">가격</th>
              <th className="py-2 font-normal">상태</th>
              <th className="py-2 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id} className="border-b border-[color:var(--border)]">
                <td className="py-3">{item.title}</td>
                <td className="py-3 lowercase">{item.category}</td>
                <td className="py-3">{formatPrice(item.price) ?? "가격 없음"}</td>
                <td className="py-3">
                  {item.soldOut ? "품절" : item.price != null ? "판매 중" : "숨김"}
                  {item.featured ? " · 메인" : ""}
                </td>
                <td className="py-3 text-right">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="text-[color:var(--muted)] hover:text-foreground"
                  >
                    수정
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
