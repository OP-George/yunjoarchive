import {
  encodeProductImage,
  getProducts,
  toCategory,
  type ShopCategory,
  type ShopItem,
} from "@/lib/products";
import {
  listStoredProducts,
  replaceStoredProducts,
  saveStoredProduct,
} from "@/lib/store";

export type ProductInput = {
  id?: number;
  title: string;
  category: string;
  imageName: string;
  detailSlug: string;
  description?: string;
  price?: number | null;
  soldOut: boolean;
  featured: boolean;
};

function normalizeProduct(input: ProductInput, id: number): ShopItem {
  const imageName = input.imageName.trim();
  const price = input.price == null ? undefined : Number(input.price);

  return {
    id,
    title: input.title.trim(),
    category: toCategory(input.category),
    imageName,
    imageSrc: encodeProductImage(imageName),
    detailSlug: input.detailSlug.trim(),
    description: input.description?.trim() || undefined,
    price: Number.isFinite(price) && price! > 0 ? price : undefined,
    soldOut: Boolean(input.soldOut),
    featured: Boolean(input.featured),
  };
}

async function ensureCatalog() {
  const stored = await listStoredProducts();
  if (stored.length > 0) return stored;
  const seeded = getProducts();
  await replaceStoredProducts(seeded);
  return seeded;
}

export async function getCatalog(): Promise<ShopItem[]> {
  const items = await ensureCatalog();
  return [...items].sort((a, b) => a.id - b.id);
}

export async function getCatalogProduct(id: number) {
  const items = await getCatalog();
  return items.find((item) => item.id === id) ?? null;
}

export async function saveCatalogProduct(input: ProductInput) {
  const items = await getCatalog();
  const title = input.title.trim();
  const detailSlug = input.detailSlug.trim();
  const imageName = input.imageName.trim();

  if (!title || !detailSlug || !imageName) {
    throw new Error("INVALID_PRODUCT");
  }

  const duplicate = items.find(
    (item) => item.detailSlug === detailSlug && item.id !== input.id
  );
  if (duplicate) {
    throw new Error("SLUG_TAKEN");
  }

  const id =
    input.id ??
    items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const product = normalizeProduct(input, id);
  await saveStoredProduct(product);
  return product;
}

export function isShopCategory(value: string): value is ShopCategory {
  return value === "Object" || value === "Tableware" || value === "Pot";
}
