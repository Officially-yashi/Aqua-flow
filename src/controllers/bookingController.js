import Booking from "../models/Booking.js";
import Tanker from "../models/Tanker.js";

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res) => {
  try {
    const { tankerId, litersBooked, deliveryAddress } = req.body;

    // Check if tanker exists and is available
    const tanker = await Tanker.findById(tankerId);
    if (!tanker) {
      return res.status(404).json({ message: "Tanker not found" });
    }
    if (!tanker.isAvailable) {
      return res.status(400).json({ message: "Tanker not available" });
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      tanker: tankerId,
      litersBooked,
      deliveryAddress,
      status: "confirmed",
    });

    // Mark tanker as unavailable
    tanker.isAvailable = false;
    await tanker.save();

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all bookings (Admin only)
// @route   GET /api/bookings
// @access  Admin
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("tanker", "tankerNumber capacity pricePerLiter");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my bookings (for logged-in user)
// @route   GET /api/bookings/my
// @access  Private
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("tanker", "tankerNumber capacity pricePerLiter");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
