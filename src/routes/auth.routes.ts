import { Router } from "express";
import { register, login, logout } from "../controllers/auth.controller";
import { authLimiter } from "../middleware/rateLimiter";
import { validateBody } from "../middleware/validate.middleware";
import { z } from "zod";

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const authRouter = Router();

authRouter.post("/register", authLimiter, validateBody(authSchema), register);
authRouter.post("/login", authLimiter, validateBody(authSchema), login);
authRouter.post("/logout", logout);
