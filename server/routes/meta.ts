import { RequestHandler } from "express";
import { AuthRequest } from "../auth";
import { UserModel } from "../models/User";
import { CategoryModel } from "../models/Catalog";

export const me: RequestHandler = async (req, res) => {
  const r = req as AuthRequest;
  if (!r.user) return res.status(401).json({ error: "Unauthorized" });
  const user = await UserModel.findById(r.user.id).select("name email role");
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
};

export const adminMetrics: RequestHandler = async (_req, res) => {
  const [users, categories] = await Promise.all([
    UserModel.countDocuments({}),
    CategoryModel.countDocuments({}),
  ]);
  res.json({ users, categories, orders: 0, sales: 0 });
};
