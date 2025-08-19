import Tanker from "../models/Tanker.js";

// Add a new tanker (Admin only)
export const addTanker = async (req, res) => {
  try {
    const { tankerNumber, capacity, pricePerLiter, isAvailable } = req.body;

    if (!tankerNumber || !capacity || pricePerLiter == null) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const tanker = new Tanker({
      tankerNumber,
      capacity,
      pricePerLiter,
      isAvailable: isAvailable !== undefined ? isAvailable : true,
    });

    const createdTanker = await tanker.save();
    res.status(201).json(createdTanker);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all tankers
export const getAllTankers = async (req, res) => {
  try {
    const tankers = await Tanker.find();
    res.json(tankers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get only available tankers
export const getAvailableTankers = async (req, res) => {
  try {
    const availableTankers = await Tanker.find({ isAvailable: true });
    res.json(availableTankers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
