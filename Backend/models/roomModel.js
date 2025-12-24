const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: [true, "Room number is required"],
      unique: true,
      trim: true,
    },
    type: {
      type: String,
      required: [true, "Room type is required"],
      enum: {
        values: ["single", "double", "suite", "deluxe", "family"],
        message: "{VALUE} is not a valid room type",
      },
    },
    capacity: {
      type: Number,
      required: [true, "Capacity is required"],
      min: [1, "Capacity must be at least 1"],
      max: [10, "Capacity cannot exceed 10"],
    },
    pricePerNight: {
      type: Number,
      required: [true, "Price per night is required"],
      min: [0, "Price cannot be negative"],
    },
    view: {
      type: String,
      enum: ["ocean", "garden", "pool", "mountain", "none"],
      default: "none",
    },
    amenities: {
      type: String,
      default: null,
      // Examples: ['wifi', 'air-conditioning', 'mini-bar', 'balcony']
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    images: {
      type: String,
      default: null,
      // Array of URLs for room photos
    },
    description: {
      type: String,
      trim: true,
    },
    // Optional: Reference to reservations (for future integration)
    reservations: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Reservation",
      },
    ],
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

const Room = mongoose.model("Room", roomSchema);

module.exports = Room;
