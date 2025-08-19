import Payment from "../models/Payment.js";
import Booking from "../models/Booking.js";

// @desc    Process Payment for a Booking
// @route   POST /api/payments
// @access  Private
const createPayment = async (req, res) => {
  try {
    const { bookingId, amount, method } = req.body;

    // Check if booking exists
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Create payment
    const payment = await Payment.create({
      user: req.user._id,
      booking: bookingId,
      amount,
      method,
      status: "Completed", // assuming success
    });

    // Mark booking as paid
    booking.paymentStatus = "Paid";
    booking.isPaid = true;
    booking.paidAt = Date.now();
    await booking.save();

    res.status(201).json({
      message: "Payment successful",
      payment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Logged-in User's Payment History
// @route   GET /api/payments/my
// @access  Private
const getMyPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user._id })
      .populate("booking");

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Single Payment by ID
// @route   GET /api/payments/:id
// @access  Private
const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate("user", "name email")
      .populate("booking");

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get All Payments (Admin Only)
// @route   GET /api/payments
// @access  Admin
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("user", "name email")
      .populate("booking");

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createPayment, getMyPayments, getPaymentById, getAllPayments };
