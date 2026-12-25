import {
  encodeProductImage,
  getDetailImages,
  getProducts,
  toCategory,
  type ShopCategory,
  type ShopItem,
} from "@/lib/products";
import {
  listProductImages,
  listStoredProducts,
  replaceStoredProducts,
  saveStoredProduct,
} from "@/lib/store";

export type ProductInput = {
  id?: number;
  title: string;
  category: string;
  imageName: string;
  listingImageName?: string;
  detailSlug: string;
  description?: string;
  price?: number | null;
  soldOut: boolean;
  featured: boolean;
  hidden: boolean;
};

export type ProductPhoto = {
  src: string;
  imageName: string;
  kind: "listing" | "detail" | "upload";
  id?: string;
};

function normalizeProduct(
  input: ProductInput,
  id: number,
  listingImageName?: string
): ShopItem {
  const imageName = input.imageName.trim();
  const listing = (listingImageName ?? input.listingImageName ?? imageName).trim();
  const price = input.price == null ? undefined : Number(input.price);

  return {
    id,
    title: input.title.trim(),
    category: toCategory(input.category),
    imageName,
    listingImageName: listing,
    imageSrc: encodeProductImage(imageName),
    detailSlug: input.detailSlug.trim(),
    description: input.description?.trim() || undefined,
    price: Number.isFinite(price) && price! > 0 ? price : undefined,
    soldOut: Boolean(input.soldOut),
    featured: Boolean(input.featured),
    hidden: Boolean(input.hidden),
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

  if (!title || !detailSlug) {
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
  const existing = items.find((item) => item.id === id);
  const product = normalizeProduct(
    input,
    id,
    existing?.listingImageName || existing?.imageName
  );
  await saveStoredProduct(product);
  return product;
}

export async function listProductPhotos(product: ShopItem): Promise<ProductPhoto[]> {
  const photos: ProductPhoto[] = [];
  const seen = new Set<string>();

  const add = (photo: ProductPhoto) => {
    if (!photo.src || seen.has(photo.src)) return;
    seen.add(photo.src);
    photos.push(photo);
  };

  const listingImageName = product.listingImageName || product.imageName;
  if (
    listingImageName &&
    !listingImageName.startsWith("media:") &&
    !listingImageName.startsWith("detail/")
  ) {
    add({
      src: encodeProductImage(listingImageName),
      imageName: listingImageName,
      kind: "listing",
    });
  }

  for (const src of getDetailImages(product.detailSlug)) {
    const file = decodeURIComponent(src.split("/").pop() ?? "");
    add({
      src,
      imageName: `detail/${product.detailSlug}/${file}`,
      kind: "detail",
    });
  }

  const uploads = await listProductImages(product.id);
  for (const upload of uploads) {
    add({
      src: `/media/${upload.id}`,
      imageName: `media:${upload.id}`,
      kind: "upload",
      id: upload.id,
    });
  }

  if (product.imageName) {
    add({
      src: encodeProductImage(product.imageName),
      imageName: product.imageName,
      kind: product.imageName.startsWith("media:")
        ? "upload"
        : product.imageName.startsWith("detail/")
          ? "detail"
          : "listing",
      id: product.imageName.startsWith("media:")
        ? product.imageName.slice(6)
        : undefined,
    });
  }

  return photos;
}

export async function getProductGallery(product: ShopItem) {
  const photos = await listProductPhotos(product);
  const main = product.imageSrc || photos[0]?.src || "";
  const rest = photos.map((photo) => photo.src).filter((src) => src !== main);
  return { main, images: rest };
}

export function isShopCategory(value: string): value is ShopCategory {
  return value === "Object" || value === "Tableware" || value === "Pot";
}
