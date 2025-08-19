import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tanker: { type: mongoose.Schema.Types.ObjectId, ref: "Tanker", required: true },
  litersBooked: { type: Number, required: true },
  status: { type: String, enum: ["pending", "confirmed", "delivered", "cancelled"], default: "pending" },
  deliveryAddress: { type: String, required: true },
  bookingDate: { type: Date, default: Date.now }
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
