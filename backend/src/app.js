import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { authMiddleware } from "./middlewares/auth.middleware.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/public", express.static("public"));

app.use(cookieParser());

//routes import

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
// import adminRoutes from "./routes/admin.routes.js";

//routes declaration

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
// app.use("/api/v1/admin", adminRoutes);

export default app;
