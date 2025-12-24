// Models/userModel.js
import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    profile: {
      phone: String,
      address: String,
      avatar: String,
    },
    bookings: [{ type: Schema.Types.ObjectId, ref: "Booking" }],
    wishlist: [{ type: Schema.Types.ObjectId, ref: "Resort" }],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
