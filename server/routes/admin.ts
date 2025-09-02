import { RequestHandler } from "express";
import { z } from "zod";
import { CategoryModel } from "../models/Catalog";
import { requireRoles, AuthRequest, authMiddleware } from "../auth";

const catSchema = z.object({ name: z.string().min(2), slug: z.string().min(2), icon: z.string().optional(), parentId: z.string().optional(), sort: z.number().optional() });

export const list: RequestHandler = async (_req, res) => {
  const cats = await CategoryModel.find().sort({ sort: 1, name: 1 });
  res.json(cats);
};

export const create = [authMiddleware, requireRoles("ADMIN","OPS"), (async (req: AuthRequest, res) => {
  const parsed = catSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const doc = await CategoryModel.create(parsed.data);
  res.status(201).json(doc);
}) as RequestHandler];

export const update = [authMiddleware, requireRoles("ADMIN","OPS"), (async (req: AuthRequest, res) => {
  const parsed = catSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const doc = await CategoryModel.findByIdAndUpdate(req.params.id, parsed.data, { new: true });
  if (!doc) return res.status(404).json({ error: "Not found" });
  res.json(doc);
}) as RequestHandler];

export const remove = [authMiddleware, requireRoles("ADMIN","OPS"), (async (req: AuthRequest, res) => {
  const doc = await CategoryModel.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ error: "Not found" });
  res.json({ ok: true });
}) as RequestHandler];
