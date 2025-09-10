import express from "express";
import {
  authMiddleware,
  // adminMiddleware,
} from "../middlewares/auth.middleware.js";

const router = express.Router();

// router.post("/trips", authMiddleware, adminMiddleware, createTrip);
// router.delete("/trips/:id", authMiddleware, adminMiddleware, deleteTrip);

export default router;
