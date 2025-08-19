import express from "express";
import { 
  createPayment, 
  getMyPayments, 
  getPaymentById, 
  getAllPayments 
} from "../controllers/paymentController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// @route   POST /api/payments
router.post("/", protect, createPayment);

// @route   GET /api/payments/my
router.get("/my", protect, getMyPayments);

// @route   GET /api/payments/:id
router.get("/:id", protect, getPaymentById);

// @route   GET /api/payments
router.get("/", protect, admin, getAllPayments);

export default router;
