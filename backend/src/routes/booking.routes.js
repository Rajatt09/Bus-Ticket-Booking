import express from "express";
import { holdSeats, purchaseSeats } from "../controllers/booking.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { roleCheck } from "../middlewares/roleCheck.middleware.js";

const router = express.Router();

router.post("/:id/hold", authMiddleware, roleCheck("passenger"), holdSeats);
router.post(
  "/:id/purchase",
  authMiddleware,
  roleCheck("passenger"),
  purchaseSeats
);

export default router;
