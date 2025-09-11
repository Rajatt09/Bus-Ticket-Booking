import express from "express";
import {
  getProfile,
  updateProfile,
  getMyTripBookings,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { roleCheck } from "../middlewares/roleCheck.middleware.js";

const router = express.Router();

router.get("/me", authMiddleware, getProfile);

// Update profile
router.put("/me", authMiddleware, updateProfile);

// Get all users (organizer or admin only)
router.get("/", authMiddleware, roleCheck("organizer"), getMyTripBookings);

export default router;
