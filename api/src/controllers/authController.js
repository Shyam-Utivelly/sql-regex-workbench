import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "../config/prisma.js";

const registerSchema = z.object({
  email: z.string().email().max(254),
  handle: z.string().min(3).max(24).regex(/^[a-zA-Z0-9_]+$/),
  password: z.string().min(8).max(100)
});

export async function register(req, res, next) {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ success: false, errors: parsed.error.flatten() });
    const { email, handle, password } = parsed.data;
    const exists = await prisma.user.findFirst({ where: { OR: [{ email }, { handle }] } });
    if (exists) return res.status(409).json({ success: false, message: "Email or handle already exists." });
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({ data: { email, handle, passwordHash }, select: { id: true, email: true, handle: true } });
    const token = jwt.sign({}, process.env.JWT_SECRET, { subject: user.id, expiresIn: "7d" });
    res.status(201).json({ success: true, user, token });
  } catch (error) { next(error); }
}

export async function login(req, res, next) {
  try {
    const parsed = z.object({ email: z.string().email(), password: z.string().min(1) }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ success: false, message: "Valid email and password are required." });
    const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }
    const token = jwt.sign({}, process.env.JWT_SECRET, { subject: user.id, expiresIn: "7d" });
    res.json({ success: true, user: { id: user.id, email: user.email, handle: user.handle }, token });
  } catch (error) { next(error); }
}
