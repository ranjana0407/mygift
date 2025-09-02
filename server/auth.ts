import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { Request, Response, NextFunction } from "express";
import { UserModel, IUser, UserRole } from "./models/User";

const ACCESS_TTL = "15m";
const REFRESH_TTL = "7d";

export function signAccess(user: IUser) {
  return jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET!, {
    expiresIn: ACCESS_TTL,
  });
}
export function signRefresh(user: IUser) {
  return jwt.sign({ sub: user._id, type: "refresh" }, process.env.JWT_SECRET!, {
    expiresIn: REFRESH_TTL,
  });
}

export async function hashPassword(pw: string) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(pw, salt);
}
export async function comparePassword(pw: string, hash: string) {
  return bcrypt.compare(pw, hash);
}

export interface AuthRequest extends Request {
  user?: { id: string; role: UserRole };
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
  const cookieToken = (req as any).cookies?.accessToken;
  const t = token || cookieToken;
  if (!t) return res.status(401).json({ error: "Unauthorized" });
  try {
    const payload = jwt.verify(t, process.env.JWT_SECRET!) as any;
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }
}

export function requireRoles(...roles: UserRole[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: "Forbidden" });
    next();
  };
}

export async function getUserFromRefresh(refresh: string) {
  const payload = jwt.verify(refresh, process.env.JWT_SECRET!) as any;
  if (payload.type !== "refresh") throw new Error("Invalid token");
  const user = await UserModel.findById(payload.sub);
  return user;
}
