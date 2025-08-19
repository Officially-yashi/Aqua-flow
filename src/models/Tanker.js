import mongoose from "mongoose";

const tankerSchema = new mongoose.Schema({
  tankerNumber: { type: String, required: true, unique: true },
  capacity: { type: Number, required: true }, // in liters
  isAvailable: { type: Boolean, default: true },
  pricePerLiter: { type: Number, required: true }
}, { timestamps: true });

const Tanker = mongoose.model("Tanker", tankerSchema);
export default Tanker;
    