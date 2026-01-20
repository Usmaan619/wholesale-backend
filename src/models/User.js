import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: { type: String, select: false },
    role: { type: String, default: "admin" },
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
