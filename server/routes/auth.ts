import { RequestHandler } from "express";
import { z } from "zod";
import { UserModel } from "../models/User";
import { comparePassword, hashPassword, signAccess, signRefresh, getUserFromRefresh } from "../auth";

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export const signup: RequestHandler = async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { name, email, password } = parsed.data;
  const exists = await UserModel.findOne({ email });
  if (exists) return res.status(409).json({ error: "Email already registered" });
  const user = await UserModel.create({ name, email, passwordHash: await hashPassword(password), role: "ADMIN" });
  const access = signAccess(user);
  const refresh = signRefresh(user);
  res.cookie("refreshToken", refresh, { httpOnly: true, sameSite: "lax", maxAge: 7*24*3600*1000 });
  res.cookie("accessToken", access, { httpOnly: true, sameSite: "lax", maxAge: 15*60*1000 });
  res.json({ access });
};

const loginSchema = z.object({ email: z.string().email(), password: z.string() });
export const login: RequestHandler = async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { email, password } = parsed.data;
  const user = await UserModel.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await comparePassword(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const access = signAccess(user);
  const refresh = signRefresh(user);
  res.cookie("refreshToken", refresh, { httpOnly: true, sameSite: "lax", maxAge: 7*24*3600*1000 });
  res.cookie("accessToken", access, { httpOnly: true, sameSite: "lax", maxAge: 15*60*1000 });
  res.json({ access });
};

export const refresh: RequestHandler = async (req, res) => {
  const rt = req.cookies?.refreshToken;
  if (!rt) return res.status(401).json({ error: "Missing token" });
  try {
    const user = await getUserFromRefresh(rt);
    if (!user) return res.status(401).json({ error: "Invalid token" });
    const access = signAccess(user);
    res.cookie("accessToken", access, { httpOnly: true, sameSite: "lax", maxAge: 15*60*1000 });
    res.json({ access });
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
};

export const logout: RequestHandler = (req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.json({ ok: true });
};
