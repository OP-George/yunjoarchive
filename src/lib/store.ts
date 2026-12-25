import { randomBytes } from "crypto";
import fs from "fs";
import path from "path";
import postgres from "postgres";
import { type OrderRecord, type OrderStatus } from "@/lib/order";
import {
  encodeProductImage,
  getProducts,
  toCategory,
  type ShopItem,
} from "@/lib/products";

export type UserRecord = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
};

export type ProductImageRecord = {
  id: string;
  productId: number;
  mime: string;
  createdAt: string;
};

type StoredImage = ProductImageRecord & {
  bytesBase64?: string;
};

type StoreShape = {
  users: UserRecord[];
  orders: OrderRecord[];
  products: ShopItem[];
  images: StoredImage[];
};

const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");

const STORE_PATH = path.join(process.cwd(), "data", "store.json");

let sqlClient: ReturnType<typeof postgres> | null = null;
let schemaReady: Promise<void> | null = null;
let writeQueue = Promise.resolve();
let postgresUnavailable = false;

function usePostgres() {
  return Boolean(process.env.DATABASE_URL) && !postgresUnavailable;
}

function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }
  if (!sqlClient) {
    sqlClient = postgres(process.env.DATABASE_URL, {
      max: 1,
      ssl: process.env.DATABASE_URL.includes("localhost") ? false : "require",
    });
  }
  return sqlClient;
}

async function ensureSchema() {
  if (!usePostgres()) return;
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL,
          password_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS orders (
          id TEXT PRIMARY KEY,
          user_id TEXT REFERENCES users(id),
          status TEXT NOT NULL,
          payload JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS products (
          id INTEGER PRIMARY KEY,
          featured BOOLEAN NOT NULL,
          category TEXT NOT NULL,
          title TEXT NOT NULL,
          image_name TEXT NOT NULL,
          listing_image_name TEXT,
          detail_slug TEXT UNIQUE NOT NULL,
          description TEXT,
          price INTEGER,
          sold_out BOOLEAN NOT NULL,
          hidden BOOLEAN NOT NULL DEFAULT FALSE
        )
      `;
      await sql`
        ALTER TABLE products
        ADD COLUMN IF NOT EXISTS hidden BOOLEAN NOT NULL DEFAULT FALSE
      `;
      await sql`
        ALTER TABLE products
        ADD COLUMN IF NOT EXISTS listing_image_name TEXT
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS product_images (
          id TEXT PRIMARY KEY,
          product_id INTEGER NOT NULL,
          mime TEXT NOT NULL,
          bytes BYTEA NOT NULL,
          created_at TIMESTAMPTZ NOT NULL
        )
      `;
    })().catch((error) => {
      schemaReady = null;
      throw error;
    });
  }
  await schemaReady;
}

async function postgresReady() {
  if (!usePostgres()) return false;
  try {
    await ensureSchema();
    return true;
  } catch (error) {
    if (
      process.env.NODE_ENV === "production" &&
      process.env.NEXT_PHASE !== "phase-production-build"
    ) {
      throw error;
    }
    postgresUnavailable = true;
    return false;
  }
}

function emptyStore(): StoreShape {
  return { users: [], orders: [], products: [], images: [] };
}

function listingImageNameFor(product: Pick<ShopItem, "id" | "imageName" | "listingImageName">) {
  if (product.listingImageName) return product.listingImageName;
  if (
    product.imageName &&
    !product.imageName.startsWith("detail/") &&
    !product.imageName.startsWith("media:")
  ) {
    return product.imageName;
  }
  return (
    getProducts().find((item) => item.id === product.id)?.listingImageName ||
    product.imageName
  );
}

function normalizeStoredProduct(product: ShopItem): ShopItem {
  const listingImageName = listingImageNameFor(product);
  return {
    ...product,
    listingImageName,
    imageSrc: encodeProductImage(product.imageName),
    hidden: Boolean(product.hidden),
    soldOut: Boolean(product.soldOut),
    featured: Boolean(product.featured),
  };
}

function readFileStore(): StoreShape {
  try {
    if (!fs.existsSync(STORE_PATH)) return emptyStore();
    const parsed = JSON.parse(fs.readFileSync(STORE_PATH, "utf8")) as StoreShape;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      products: Array.isArray(parsed.products)
        ? parsed.products.map(normalizeStoredProduct)
        : [],
      images: Array.isArray(parsed.images) ? parsed.images : [],
    };
  } catch {
    return emptyStore();
  }
}

function writeFileStore(store: StoreShape) {
  fs.mkdirSync(path.dirname(STORE_PATH), { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

function withFileLock<T>(fn: () => T): Promise<T> {
  const run = writeQueue.then(fn, fn);
  writeQueue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

function mapProduct(row: {
  id: number;
  featured: boolean;
  category: string;
  title: string;
  image_name: string;
  listing_image_name?: string | null;
  detail_slug: string;
  description: string | null;
  price: number | null;
  sold_out: boolean;
  hidden?: boolean;
}): ShopItem {
  return {
    id: row.id,
    title: row.title,
    category: toCategory(row.category),
    imageName: row.image_name,
    listingImageName: listingImageNameFor({
      id: row.id,
      imageName: row.image_name,
      listingImageName: row.listing_image_name ?? "",
    }),
    imageSrc: encodeProductImage(row.image_name),
    detailSlug: row.detail_slug,
    description: row.description?.trim() || undefined,
    price: row.price ?? undefined,
    soldOut: row.sold_out,
    featured: row.featured,
    hidden: Boolean(row.hidden),
  };
}

export function createId(prefix: string) {
  return `${prefix}_${randomBytes(8).toString("hex")}`;
}

export function createOrderId() {
  const now = new Date();
  const stamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("");
  return `YJ-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function findUserByEmail(email: string) {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<
      {
        id: string;
        email: string;
        name: string;
        password_hash: string;
        created_at: Date;
      }[]
    >`SELECT id, email, name, password_hash, created_at FROM users WHERE email = ${email} LIMIT 1`;
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      email: row.email,
      name: row.name,
      passwordHash: row.password_hash,
      createdAt: row.created_at.toISOString(),
    } satisfies UserRecord;
  }

  return readFileStore().users.find((user) => user.email === email) ?? null;
}

export async function findUserById(id: string) {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<
      {
        id: string;
        email: string;
        name: string;
        password_hash: string;
        created_at: Date;
      }[]
    >`SELECT id, email, name, password_hash, created_at FROM users WHERE id = ${id} LIMIT 1`;
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      email: row.email,
      name: row.name,
      passwordHash: row.password_hash,
      createdAt: row.created_at.toISOString(),
    } satisfies UserRecord;
  }

  return readFileStore().users.find((user) => user.id === id) ?? null;
}

export async function listUsers() {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<
      {
        id: string;
        email: string;
        name: string;
        created_at: Date;
      }[]
    >`SELECT id, email, name, created_at FROM users ORDER BY created_at DESC`;
    return rows.map((row) => ({
      id: row.id,
      email: row.email,
      name: row.name,
      createdAt: row.created_at.toISOString(),
    }));
  }

  return readFileStore()
    .users.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createUser(input: {
  email: string;
  name: string;
  passwordHash: string;
}) {
  const user: UserRecord = {
    id: createId("usr"),
    email: input.email,
    name: input.name,
    passwordHash: input.passwordHash,
    createdAt: new Date().toISOString(),
  };

  if (await postgresReady()) {
    const sql = getSql();
    await sql`
      INSERT INTO users (id, email, name, password_hash, created_at)
      VALUES (${user.id}, ${user.email}, ${user.name}, ${user.passwordHash}, ${user.createdAt})
    `;
    return user;
  }

  return withFileLock(() => {
    const store = readFileStore();
    if (store.users.some((entry) => entry.email === user.email)) {
      throw new Error("EMAIL_TAKEN");
    }
    store.users.push(user);
    writeFileStore(store);
    return user;
  });
}

export async function createOrder(order: OrderRecord) {
  if (await postgresReady()) {
    const sql = getSql();
    await sql`
      INSERT INTO orders (id, user_id, status, payload, created_at)
      VALUES (${order.id}, ${order.userId}, ${order.status}, ${sql.json(order)}, ${order.createdAt})
    `;
    return order;
  }

  return withFileLock(() => {
    const store = readFileStore();
    store.orders.push(order);
    writeFileStore(store);
    return order;
  });
}

export async function findOrderById(id: string) {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<{ payload: OrderRecord }[]>`
      SELECT payload FROM orders WHERE id = ${id} LIMIT 1
    `;
    return rows[0]?.payload ?? null;
  }

  return readFileStore().orders.find((order) => order.id === id) ?? null;
}

export async function listOrdersByUser(userId: string) {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<{ payload: OrderRecord }[]>`
      SELECT payload FROM orders WHERE user_id = ${userId} ORDER BY created_at DESC
    `;
    return rows.map((row) => row.payload);
  }

  return readFileStore()
    .orders.filter((order) => order.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function listAllOrders() {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<{ payload: OrderRecord }[]>`
      SELECT payload FROM orders ORDER BY created_at DESC
    `;
    return rows.map((row) => row.payload);
  }

  return [...readFileStore().orders].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const current = await findOrderById(id);
  if (!current) return null;
  const next = { ...current, status };

  if (await postgresReady()) {
    const sql = getSql();
    await sql`
      UPDATE orders
      SET status = ${status}, payload = ${sql.json(next)}
      WHERE id = ${id}
    `;
    return next;
  }

  return withFileLock(() => {
    const store = readFileStore();
    const index = store.orders.findIndex((order) => order.id === id);
    if (index < 0) return null;
    store.orders[index] = next;
    writeFileStore(store);
    return next;
  });
}

export async function listStoredProducts() {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<
      {
        id: number;
        featured: boolean;
        category: string;
        title: string;
        image_name: string;
        listing_image_name: string | null;
        detail_slug: string;
        description: string | null;
        price: number | null;
        sold_out: boolean;
        hidden: boolean;
      }[]
    >`SELECT id, featured, category, title, image_name, listing_image_name, detail_slug, description, price, sold_out, hidden FROM products ORDER BY id ASC`;
    return rows.map(mapProduct);
  }

  return readFileStore().products;
}

export async function replaceStoredProducts(products: ShopItem[]) {
  if (await postgresReady()) {
    const sql = getSql();
    await sql.begin(async (tx) => {
      await tx`DELETE FROM products`;
      for (const product of products) {
        await tx`
          INSERT INTO products (
            id, featured, category, title, image_name, listing_image_name, detail_slug, description, price, sold_out, hidden
          ) VALUES (
            ${product.id},
            ${product.featured},
            ${product.category},
            ${product.title},
            ${product.imageName},
            ${product.listingImageName},
            ${product.detailSlug},
            ${product.description ?? null},
            ${product.price ?? null},
            ${product.soldOut},
            ${product.hidden}
          )
        `;
      }
    });
    return products;
  }

  return withFileLock(() => {
    const store = readFileStore();
    store.products = products;
    writeFileStore(store);
    return products;
  });
}

export async function saveStoredProduct(product: ShopItem) {
  if (await postgresReady()) {
    const sql = getSql();
    await sql`
      INSERT INTO products (
        id, featured, category, title, image_name, listing_image_name, detail_slug, description, price, sold_out, hidden
      ) VALUES (
        ${product.id},
        ${product.featured},
        ${product.category},
        ${product.title},
        ${product.imageName},
        ${product.listingImageName},
        ${product.detailSlug},
        ${product.description ?? null},
        ${product.price ?? null},
        ${product.soldOut},
        ${product.hidden}
      )
      ON CONFLICT (id) DO UPDATE SET
        featured = EXCLUDED.featured,
        category = EXCLUDED.category,
        title = EXCLUDED.title,
        image_name = EXCLUDED.image_name,
        listing_image_name = EXCLUDED.listing_image_name,
        detail_slug = EXCLUDED.detail_slug,
        description = EXCLUDED.description,
        price = EXCLUDED.price,
        sold_out = EXCLUDED.sold_out,
        hidden = EXCLUDED.hidden
    `;
    return product;
  }

  return withFileLock(() => {
    const store = readFileStore();
    const index = store.products.findIndex((item) => item.id === product.id);
    if (index >= 0) store.products[index] = product;
    else store.products.push(product);
    writeFileStore(store);
    return product;
  });
}

export async function listProductImages(productId: number) {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<
      { id: string; product_id: number; mime: string; created_at: Date }[]
    >`SELECT id, product_id, mime, created_at FROM product_images WHERE product_id = ${productId} ORDER BY created_at ASC`;
    return rows.map((row) => ({
      id: row.id,
      productId: row.product_id,
      mime: row.mime,
      createdAt: row.created_at.toISOString(),
    }));
  }

  return readFileStore()
    .images.filter((image) => image.productId === productId)
    .map(({ id, productId: storedProductId, mime, createdAt }) => ({
      id,
      productId: storedProductId,
      mime,
      createdAt,
    }));
}

export async function getProductImage(id: string) {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<{ mime: string; bytes: Buffer }[]>`
      SELECT mime, bytes FROM product_images WHERE id = ${id} LIMIT 1
    `;
    const row = rows[0];
    if (!row) return null;
    return { mime: row.mime, bytes: Buffer.from(row.bytes) };
  }

  const image = readFileStore().images.find((entry) => entry.id === id);
  if (!image) return null;
  const filePath = path.join(UPLOAD_DIR, image.id);
  if (fs.existsSync(filePath)) {
    return { mime: image.mime, bytes: fs.readFileSync(filePath) };
  }
  if (image.bytesBase64) {
    return { mime: image.mime, bytes: Buffer.from(image.bytesBase64, "base64") };
  }
  return null;
}

export async function saveProductImage(input: {
  productId: number;
  mime: string;
  bytes: Buffer;
}) {
  const image: ProductImageRecord = {
    id: createId("img"),
    productId: input.productId,
    mime: input.mime,
    createdAt: new Date().toISOString(),
  };

  if (await postgresReady()) {
    const sql = getSql();
    await sql`
      INSERT INTO product_images (id, product_id, mime, bytes, created_at)
      VALUES (${image.id}, ${image.productId}, ${image.mime}, ${input.bytes}, ${image.createdAt})
    `;
    return image;
  }

  return withFileLock(() => {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    fs.writeFileSync(path.join(UPLOAD_DIR, image.id), input.bytes);
    const store = readFileStore();
    store.images.push(image);
    writeFileStore(store);
    return image;
  });
}

export async function deleteProductImage(id: string) {
  if (await postgresReady()) {
    const sql = getSql();
    const rows = await sql<{ id: string }[]>`
      DELETE FROM product_images WHERE id = ${id} RETURNING id
    `;
    return Boolean(rows[0]);
  }

  return withFileLock(() => {
    const store = readFileStore();
    const index = store.images.findIndex((image) => image.id === id);
    if (index < 0) return false;
    store.images.splice(index, 1);
    writeFileStore(store);
    const filePath = path.join(UPLOAD_DIR, id);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    return true;
  });
}

export function publicUser(user: UserRecord) {
  return { id: user.id, email: user.email, name: user.name };
}
