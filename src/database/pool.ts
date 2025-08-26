import { config } from "dotenv";
import pg, { QueryResultRow } from "pg";

const { Pool } = pg;

config();

console.log("DB_PASSWORD:", process.env.DB_PASSWORD, typeof process.env.DB_PASSWORD);
console.log("DB_USER:", process.env.DB_USER, typeof process.env.DB_USER);
console.log("DATABASE_URL:", process.env.DATABASE_URL, typeof process.env.DATABASE_URL);

export const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
      idleTimeoutMillis: 30000,
});
export async function query<T extends QueryResultRow = any>(text: string, params?: any[]) {
      const res = await pool.query<T>(text, params);
      return res.rows;
}

export async function withClient<T>(fn: (client: pg.PoolClient) => Promise<T>) {
      const client = await pool.connect();
      try {
            return await fn(client);
      } finally {
            client.release();
      }
}
