import express from "express";
import { protect, admin } from "../middlewares/authMiddleware.js";
import {
  addTanker,
  getAllTankers,
  getAvailableTankers,
} from "../controllers/tankerController.js";

const router = express.Router();

// @desc    Add a new tanker (Admin only)
// @route   POST /api/tankers
router.post("/", protect, admin, addTanker);

// @desc    Get all tankers
// @route   GET /api/tankers
router.get("/", protect, admin, getAllTankers);

// @desc    Get available tankers
// @route   GET /api/tankers/available
router.get("/available", getAvailableTankers);

export default router;
