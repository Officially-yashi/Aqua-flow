import express from "express";
import { protect, admin } from "../middlewares/authMiddleware.js";
import {
  createBooking,
  getAllBookings,
  getMyBookings,
} from "../controllers/bookingController.js";

const router = express.Router();

// Create a new booking
router.post("/", protect, createBooking);

// Get all bookings (Admin only)
router.get("/", protect, admin, getAllBookings);

// Get my bookings (for logged-in user)
router.get("/my", protect, getMyBookings);

export default router;
