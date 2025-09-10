import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) return res.status(400).json({ error: error.message });

  const { session, user } = data;

  if (!session || !user)
    return res.status(401).json({ error: "Invalid credentials" });

  // Set refresh_token in HttpOnly cookie
  res.cookie("refresh_token", session.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "None",
    path: "/",
  });

  return res.json({
    access_token: session.access_token,
    user,
  });
};

export const refreshToken = async (req, res) => {
  const refresh_token = req.cookies?.refresh_token;
  if (!refresh_token)
    return res.status(401).json({ error: "No refresh token" });

  const { data, error } = await supabase.auth.refreshSession({ refresh_token });
  if (error) return res.status(401).json({ error: error.message });

  const { session, user } = data;

  // Reset cookie with new refresh token
  res.cookie("refresh_token", session.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "None",
    path: "/",
  });

  return res.json({
    access_token: session.access_token,
    user,
  });
};

export const logout = (req, res) => {
  res.clearCookie("refresh_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "None",
    path: "/",
  });
  return res.json({ message: "Logged out" });
};
