import { promises as fs } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { pool } from "./pool.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const migrationsDir = join(__dirname, "migrations");

async function ensureMigrationsTable() {
      await pool.query(`
    CREATE TABLE IF NOT EXISTS _migrations (
      id SERIAL PRIMARY KEY,
      name TEXT UNIQUE NOT NULL,
      run_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}

async function alreadyRun(): Promise<Set<string>> {
      const res = await pool.query<{ name: string }>("SELECT name FROM _migrations ORDER BY id");
      return new Set(res.rows.map((r) => r.name));
}

async function run() {
      await ensureMigrationsTable();
      const ran = await alreadyRun();

      const files = (await fs.readdir(migrationsDir)).filter((f) => f.endsWith(".sql")).sort();

      for (const file of files) {
            if (ran.has(file)) {
                  console.log("✓ already applied:", file);
                  continue;
            }
            const sql = await fs.readFile(join(migrationsDir, file), "utf8");
            console.log("→ applying:", file);
            const client = await pool.connect();
            try {
                  await client.query("BEGIN");
                  await client.query(sql);
                  await client.query("INSERT INTO _migrations(name) VALUES ($1)", [file]);
                  await client.query("COMMIT");
                  console.log("✓ applied:", file);
            } catch (e) {
                  await client.query("ROLLBACK");
                  console.error("✗ failed:", file, e);
                  process.exitCode = 1;
                  throw e;
            } finally {
                  client.release();
            }
      }
}

run()
      .then(() => {
            console.log("All migrations up to date.");
            return pool.end();
      })
      .catch(async (e) => {
            await pool.end();
            process.exit(1);
      });
