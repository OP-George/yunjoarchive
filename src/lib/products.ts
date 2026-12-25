import fs from "fs";
import path from "path";
import detailImageManifest from "@/lib/detail-image-manifest.json";

export type ShopCategory = "Object" | "Tableware" | "Pot";

export type ShopItem = {
  id: number;
  title: string;
  category: ShopCategory;
  imageName: string;
  listingImageName: string;
  imageSrc: string;   // URL-encoded path for next/image
  detailSlug: string; // CSV F열: detail 폴더 이름
  description?: string;
  price?: number;
  soldOut: boolean;
  /** true = 메인 페이지 대표 노출 대상 (CSV A열 O) */
  featured: boolean;
  /** true = 홈, 샵, 상품 페이지에서 완전히 숨김 */
  hidden: boolean;
};

export const VALID_CATEGORIES: ShopCategory[] = ["Object", "Tableware", "Pot"];

export function toCategory(raw: string): ShopCategory {
  const v = raw.trim().toLowerCase();
  const match = VALID_CATEGORIES.find((c) => c.toLowerCase() === v);
  return match ?? "Object";
}

export function encodeProductImage(filename: string) {
  if (!filename) return "";
  if (filename.startsWith("media:")) {
    return `/media/${encodeURIComponent(filename.slice(6))}`;
  }

  const encodedFilename = filename
    .split("/")
    .map((segment) => {
      const lastDot = segment.lastIndexOf(".");
      if (lastDot <= 0) return encodeURIComponent(segment);
      const name = segment.slice(0, lastDot);
      const ext = segment.slice(lastDot + 1).toLowerCase();
      return `${encodeURIComponent(name)}.${ext}`;
    })
    .join("/");

  return `/products/images/${encodedFilename}`;
}

export function getProducts(): ShopItem[] {
  const csvPath = path.join(
    process.cwd(),
    "public",
    "products",
    "products.csv"
  );

  const raw = fs
    .readFileSync(csvPath, "utf8")
    .replace(/^\uFEFF/, ""); // strip BOM if present

  const lines = raw.split(/\r?\n/).filter(Boolean);
  // 첫 줄은 헤더이므로 제거
  const dataLines = lines.slice(1);

  const items: ShopItem[] = [];

  for (const line of dataLines) {
    const parts = line.split(",");
    if (parts.length < 6) continue;

    const [
      displayRaw,
      numRaw,
      categoryRaw,
      titleRaw,
      imageRaw,
      detailRaw,
      descriptionRaw = "",
      priceRaw = "",
      soldOutRaw = "",
    ] = parts;

    const filename = imageRaw.trim();
    const price = Number(priceRaw.trim());

    items.push({
      id: Number(numRaw.trim()),
      title: titleRaw.trim(),
      category: toCategory(categoryRaw),
      imageName: filename,
      listingImageName: filename,
      imageSrc: encodeProductImage(filename),
      detailSlug: detailRaw.trim(),
      description: descriptionRaw.trim() || undefined,
      price: Number.isFinite(price) && priceRaw.trim() ? price : undefined,
      soldOut: soldOutRaw.trim().toUpperCase() === "O",
      featured: displayRaw.trim() === "O",
      hidden: false,
    });

  }

  return items;
}

export function isListedProduct(item: ShopItem) {
  return !item.hidden && item.price != null;
}

/** detail 폴더 내 이미지 목록을 숫자 순서로 반환 */
export function getDetailImages(slug: string): string[] {
  const files = (detailImageManifest as Record<string, string[]>)[slug] ?? [];
  return files.map(
    (file) =>
      `/products/images/detail/${encodeURIComponent(slug)}/${encodeURIComponent(file)}`
  );
}
