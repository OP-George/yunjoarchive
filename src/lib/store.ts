import { randomBytes } from "crypto";
import fs from "fs";
import path from "path";
import postgres from "postgres";
import { type OrderRecord } from "@/lib/order";

export type UserRecord = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
};

type StoreShape = {
  users: UserRecord[];
  orders: OrderRecord[];
};

const STORE_PATH = path.join(process.cwd(), "data", "store.json");

let sqlClient: ReturnType<typeof postgres> | null = null;
let schemaReady: Promise<void> | null = null;
let writeQueue = Promise.resolve();

function usePostgres() {
  return Boolean(process.env.DATABASE_URL);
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
    })();
  }
  await schemaReady;
}

function emptyStore(): StoreShape {
  return { users: [], orders: [] };
}

function readFileStore(): StoreShape {
  try {
    if (!fs.existsSync(STORE_PATH)) return emptyStore();
    const parsed = JSON.parse(fs.readFileSync(STORE_PATH, "utf8")) as StoreShape;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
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
  if (usePostgres()) {
    await ensureSchema();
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
  if (usePostgres()) {
    await ensureSchema();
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

  if (usePostgres()) {
    await ensureSchema();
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
  if (usePostgres()) {
    await ensureSchema();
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
  if (usePostgres()) {
    await ensureSchema();
    const sql = getSql();
    const rows = await sql<{ payload: OrderRecord }[]>`
      SELECT payload FROM orders WHERE id = ${id} LIMIT 1
    `;
    return rows[0]?.payload ?? null;
  }

  return readFileStore().orders.find((order) => order.id === id) ?? null;
}

export async function listOrdersByUser(userId: string) {
  if (usePostgres()) {
    await ensureSchema();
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

export function publicUser(user: UserRecord) {
  return { id: user.id, email: user.email, name: user.name };
}
