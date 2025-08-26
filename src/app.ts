import express from "express";
import dotenv from "dotenv";
import { pool } from "./database/pool.js";

const envFile = process.env.NODE_ENV === "production" ? ".env.prod" : ".env.dev";
dotenv.config({ path: envFile });

async function testConnection() {
  try {
    const client = await pool.connect();
    const res = await client.query("SELECT current_user, session_user, current_database()");
    console.log("Connected as:", res.rows[0]);
    client.release();
  } catch (err) {
    console.error("DB connection failed:", err);
  }
}

testConnection();


const app = express();

app.get("/", (req, res) => {
      res.send("Hello World!");
});

export default app;
