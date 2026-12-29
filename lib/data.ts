import { Pool } from "pg";
import { cache } from "react";
import catalog from "@/data/products.json";
import defaults from "@/data/settings.json";
import type { Settings, Product } from "./types";

const db = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      connectionTimeoutMillis: 3500,
    })
  : null;
let ready: Promise<unknown> | undefined;
async function database() {
  if (!db) throw Error("Storage not configured");
  ready ??= db
    .query(
      "CREATE TABLE IF NOT EXISTS avior_catalog_ils (id integer primary key, payload jsonb)",
    )
    .catch((e) => {
      ready = undefined;
      throw e;
    });
  await ready;
  return db;
}
const rows = cache(async () => {
  if (!db) return [];
  try {
    return (
      await (
        await database()
      ).query("SELECT id,payload FROM avior_catalog_ils ORDER BY id")
    ).rows;
  } catch {
    console.error("Avior storage unavailable");
    return [];
  }
});
export async function getProducts(): Promise<Product[]> {
  const items = new Map<number, Product>(catalog.map((p) => [p.id, p]));
  for (const { id, payload } of await rows())
    if (id > 0) {
      if (payload) items.set(id, payload);
      else items.delete(id);
    }
  return Array.from(items.values());
}
export async function getProductById(id: number) {
  return (await getProducts()).find((p) => p.id === id);
}
export async function getSettings(): Promise<Settings> {
  return (await rows()).find((r) => r.id === 0)?.payload ?? defaults;
}
export async function save(id: number, payload: Product | Settings | null) {
  await (
    await database()
  ).query(
    "INSERT INTO avior_catalog_ils (id,payload) VALUES ($1,$2) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload",
    [id, payload],
  );
}
