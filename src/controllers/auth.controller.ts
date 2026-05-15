import { Request, Response } from "express";
import { supabase } from "../config/database";

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  res.status(201).json({
    success: true,
    message: "Registro exitoso. Revisa tu email para confirmar.",
    data: { id: data.user?.id, email: data.user?.email },
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  res.json({
    success: true,
    token: data.session?.access_token,
    expires_in: data.session?.expires_in,
  });
};

export const logout = async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    await supabase.auth.signOut();
  }
  res.json({ success: true, message: "Sesión cerrada correctamente" });
};
