import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import winston from "winston";
import * as expressWinston from "express-winston";
import { handleDemo } from "./routes/demo";
import { listCategories as listCategoriesStub, checkServiceability } from "./routes/catalog";
import { connectMongo } from "./db";
import { signup, login, refresh, logout } from "./routes/auth";
import { list as adminList, create as adminCreate, update as adminUpdate, remove as adminRemove } from "./routes/admin";
import { me, adminMetrics } from "./routes/meta";
import { authMiddleware } from "./auth";

export function createServer() {
  const app = express();

  // Security & middleware
  const isDev = process.env.NODE_ENV !== "production";

app.use(
  helmet(
    isDev
      ? { contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }
      : {
          contentSecurityPolicy: {
            useDefaults: true,
            directives: {
              "script-src": ["'self'"],            // yahan prod ke allowed domains/nonce add karo
              "style-src": ["'self'", "'unsafe-inline'"],
              "img-src": ["'self'", "data:", "blob:"],
              "font-src": ["'self'", "data:"],
              "connect-src": ["'self'"],
            },
          },
        }
  )
);

  app.use(cors({ origin: process.env.CORS_ORIGINS?.split(",") || true, credentials: true }));
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use("/api", rateLimit({ windowMs: 60 * 1000, limit: 120 }));
  app.use(
    expressWinston.logger({
      transports: [new winston.transports.Console()],
      format: winston.format.json(),
    }),
  );

  // DB
  const uri = process.env.MONGODB_URI;
  if (!uri) console.warn("MONGODB_URI not set");
  else void connectMongo(uri);

  // Health
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  // Demo
  app.get("/api/demo", handleDemo);

  // Auth
  app.post("/api/auth/signup", signup);
  app.post("/api/auth/login", login);
  app.post("/api/auth/refresh", refresh);
  app.post("/api/auth/logout", logout);
  app.get("/api/me", authMiddleware as any, me);

  // Public Catalog stubs
  app.get("/api/categories", process.env.MONGODB_URI ? adminList : listCategoriesStub);
  app.get("/api/serviceability", checkServiceability);

  // Admin Category CRUD (requires JWT via auth middleware in route handlers)
  app.get("/api/admin/categories", adminList);
  app.post("/api/admin/categories", adminCreate as any);
  app.put("/api/admin/categories/:id", adminUpdate as any);
  app.delete("/api/admin/categories/:id", adminRemove as any);
  app.get("/api/admin/metrics", authMiddleware as any, adminMetrics);

  return app;
}
