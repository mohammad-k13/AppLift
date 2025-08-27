import express from "express";
import dotenv from "dotenv";
import { pool } from "./database/pool.js";

const envFile = process.env.NODE_ENV === "production" ? ".env.prod" : ".env.dev";
dotenv.config({ path: envFile });

const app = express();

app.get("/", (req, res) => {
      res.send("Hello World!");
});

export default app;
