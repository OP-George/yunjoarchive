"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { type ShopItem } from "@/lib/products";
import { formatPrice } from "@/lib/price";

function productStatusLabel(item: ShopItem) {
  if (item.hidden) return "숨김";
  if (item.soldOut) return "품절";
  if (item.price != null) return "판매 중";
  return "가격 없음";
}

type ProductPhoto = {
  src: string;
  imageName: string;
  kind: "listing" | "detail" | "upload";
  id?: string;
};

const EMPTY = {
  title: "",
  category: "Object",
  imageName: "",
  detailSlug: "",
  description: "",
  price: "",
  soldOut: false,
  featured: false,
  hidden: false,
};

export function AdminProducts({ initial }: { initial: ShopItem[] }) {
  const [products, setProducts] = useState(initial);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [photos, setPhotos] = useState<ProductPhoto[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);

  const editing = useMemo(
    () => products.find((item) => item.id === editingId) ?? null,
    [editingId, products]
  );

  useEffect(() => {
    if (typeof editingId !== "number") {
      setPhotos([]);
      return;
    }

    let cancelled = false;
    void fetch(`/api/admin/products/${editingId}/images`)
      .then(async (response) => {
        const data = (await response.json()) as { images?: ProductPhoto[] };
        if (!cancelled) setPhotos(data.images ?? []);
      })
      .catch(() => {
        if (!cancelled) setPhotos([]);
      });

    return () => {
      cancelled = true;
    };
  }, [editingId]);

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
      hidden: item.hidden,
    });
    setError("");
  };

  const startNew = () => {
    setEditingId("new");
    setForm(EMPTY);
    setPhotos([]);
    setError("");
  };

  const payloadFromForm = (imageName = form.imageName) => ({
    title: form.title,
    category: form.category,
    imageName,
    detailSlug: form.detailSlug,
    description: form.description,
    price: form.price.trim() ? Number(form.price) : null,
    soldOut: form.soldOut,
    featured: form.featured,
    hidden: form.hidden,
  });

  const rememberProduct = (product: ShopItem) => {
    setProducts((current) => {
      const next = current.filter((item) => item.id !== product.id);
      return [...next, product].sort((a, b) => a.id - b.id);
    });
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      const response = await fetch(
        editingId === "new" ? "/api/admin/products" : `/api/admin/products/${editingId}`,
        {
          method: editingId === "new" ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payloadFromForm()),
        }
      );
      const data = (await response.json()) as { product?: ShopItem; error?: string };
      if (!response.ok || !data.product) {
        setError(data.error ?? "저장하지 못했습니다.");
        return;
      }
      rememberProduct(data.product);
      setEditingId(data.product.id);
      setForm((current) => ({ ...current, imageName: data.product!.imageName }));
    } catch {
      setError("저장하지 못했습니다.");
    } finally {
      setPending(false);
    }
  };

  const setMainPhoto = async (photo: ProductPhoto) => {
    if (typeof editingId !== "number") return;
    setPending(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/products/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payloadFromForm(photo.imageName)),
      });
      const data = (await response.json()) as { product?: ShopItem; error?: string };
      if (!response.ok || !data.product) {
        setError(data.error ?? "메인 이미지를 바꾸지 못했습니다.");
        return;
      }
      rememberProduct(data.product);
      setForm((current) => ({ ...current, imageName: data.product!.imageName }));
    } catch {
      setError("메인 이미지를 바꾸지 못했습니다.");
    } finally {
      setPending(false);
    }
  };

  const uploadPhotos = async (files: FileList | null) => {
    if (!files?.length || typeof editingId !== "number") return;
    setUploading(true);
    setError("");
    try {
      for (const file of Array.from(files)) {
        const body = new FormData();
        body.append("file", file);
        const response = await fetch(`/api/admin/products/${editingId}/images`, {
          method: "POST",
          body,
        });
        const data = (await response.json()) as {
          image?: ProductPhoto;
          product?: ShopItem;
          error?: string;
        };
        if (!response.ok || !data.image) {
          setError(data.error ?? "사진을 등록하지 못했습니다.");
          return;
        }
        setPhotos((current) =>
          current.some((photo) => photo.src === data.image!.src)
            ? current
            : [...current, data.image!]
        );
        if (data.product) {
          rememberProduct(data.product);
          setForm((current) => ({ ...current, imageName: data.product!.imageName }));
        }
      }
    } catch {
      setError("사진을 등록하지 못했습니다.");
    } finally {
      setUploading(false);
    }
  };

  const deletePhoto = async (photo: ProductPhoto) => {
    if (!photo.id || typeof editingId !== "number") return;
    setPending(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/images/${photo.id}`, {
        method: "DELETE",
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "사진을 삭제하지 못했습니다.");
        return;
      }
      setPhotos((current) => current.filter((item) => item.id !== photo.id));
      if (form.imageName === photo.imageName) {
        const fallback = photos.find((item) => item.id !== photo.id);
        if (fallback) await setMainPhoto(fallback);
      }
    } catch {
      setError("사진을 삭제하지 못했습니다.");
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

      <div className="space-y-1 text-[0.72rem] leading-[1.8] text-[color:var(--muted)]">
        <p>가격 없음: 가격이 비어 있어 홈과 샵 목록에 나오지 않습니다. 주소를 알면 상품 페이지는 열립니다.</p>
        <p>품절: 목록에는 보이지만 구매할 수 없습니다.</p>
        <p>숨김: 홈, 샵, 상품 페이지에서 모두 보이지 않습니다.</p>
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

          <div className="space-y-3">
            <p className="text-[0.72rem] text-[color:var(--muted)]">등록된 사진</p>
            {typeof editingId !== "number" ? (
              <p className="text-[0.72rem] text-[color:var(--faint)]">
                상품을 먼저 저장하면 사진을 첨부할 수 있습니다.
              </p>
            ) : photos.length === 0 ? (
              <p className="text-[0.72rem] text-[color:var(--faint)]">등록된 사진이 없습니다.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {photos.map((photo) => {
                  const isMain = form.imageName === photo.imageName;
                  return (
                    <div key={photo.src} className="space-y-2">
                      <div className="relative aspect-square overflow-hidden bg-neutral-50">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.src}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                        {isMain ? (
                          <span className="absolute left-2 top-2 bg-foreground px-2 py-1 text-[0.62rem] text-white">
                            메인
                          </span>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap gap-2 text-[0.68rem]">
                        {isMain ? (
                          <span className="text-[color:var(--muted)]">메인 이미지</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void setMainPhoto(photo)}
                            className="text-[color:var(--muted)] hover:text-foreground"
                          >
                            메인으로
                          </button>
                        )}
                        {photo.kind === "upload" ? (
                          <button
                            type="button"
                            onClick={() => void deletePhoto(photo)}
                            className="text-[color:var(--faint)] hover:text-foreground"
                          >
                            삭제
                          </button>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            {typeof editingId === "number" ? (
              <label className="block text-[0.72rem] text-[color:var(--muted)]">
                사진 첨부
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  disabled={uploading}
                  onChange={(event) => {
                    void uploadPhotos(event.target.files);
                    event.target.value = "";
                  }}
                  className="mt-1 block w-full text-[0.75rem] text-foreground"
                />
              </label>
            ) : null}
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
                checked={form.hidden}
                onChange={(event) => setForm({ ...form, hidden: event.target.checked })}
              />
              숨김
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
              <th className="py-2 font-normal">사진</th>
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
                <td className="py-3">
                  {item.imageSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageSrc}
                      alt=""
                      className="h-12 w-12 object-cover"
                    />
                  ) : (
                    <span className="text-[color:var(--faint)]">없음</span>
                  )}
                </td>
                <td className="py-3">{item.title}</td>
                <td className="py-3 lowercase">{item.category}</td>
                <td className="py-3">{formatPrice(item.price) ?? "가격 없음"}</td>
                <td className="py-3">
                  {productStatusLabel(item)}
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
