import mongoose from "mongoose";

const retailCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    note: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("RetailCategory", retailCategorySchema);
