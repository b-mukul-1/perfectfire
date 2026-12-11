// One-time copy of the local SQLite database (data/perfectfire.db) into Turso.
//
// Usage (PowerShell):
//   $env:TURSO_DATABASE_URL="libsql://your-db.turso.io"; $env:TURSO_AUTH_TOKEN="..."; node scripts/migrate-to-turso.mjs
//
// Safe to re-run: rows are upserted by primary key, nothing is deleted.
import { createClient } from "@libsql/client";

const url = process.env.TURSO_DATABASE_URL?.trim();
const authToken = process.env.TURSO_AUTH_TOKEN?.trim();
if (!url || !authToken) {
  console.error("Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN first.");
  process.exit(1);
}

const source = createClient({ url: "file:data/perfectfire.db" });
const target = createClient({ url, authToken });

const tables = await source.execute(
  "SELECT name, sql FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'"
);

for (const { name, sql } of tables.rows) {
  await target.execute(String(sql).replace(/^CREATE TABLE\s+/i, "CREATE TABLE IF NOT EXISTS "));

  const rows = await source.execute(`SELECT * FROM "${name}"`);
  if (rows.rows.length === 0) {
    console.log(`${name}: 0 rows`);
    continue;
  }
  const cols = rows.columns;
  const insert = `INSERT OR REPLACE INTO "${name}" (${cols.map((c) => `"${c}"`).join(", ")}) VALUES (${cols
    .map(() => "?")
    .join(", ")})`;

  const BATCH = 50;
  for (let i = 0; i < rows.rows.length; i += BATCH) {
    const chunk = rows.rows.slice(i, i + BATCH);
    await target.batch(
      chunk.map((row) => ({ sql: insert, args: cols.map((c) => row[c] ?? null) })),
      "write"
    );
  }
  const check = await target.execute(`SELECT COUNT(*) AS c FROM "${name}"`);
  console.log(`${name}: copied ${rows.rows.length} rows (Turso now has ${check.rows[0].c})`);
}

console.log("\nDone. Your Turso database now has all local data.");
