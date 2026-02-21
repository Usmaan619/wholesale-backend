// models/Product.js - Add validation and indexes
import mongoose from "mongoose";

const RetailProductSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: [false, "Category is required"],
      trim: true,
      index: true,
    },
    certificationName: {
      type: String,
    },
    name: {
      type: String,
      required: [false, "Name is required"],
      unique: true,
      trim: true,
      index: true,
    },
    unit: {
      type: String,
      required: [false, "Unit is required"],
      trim: true,
    },
    purchasePrice: {
      type: Number,
      required: [false, "Purchase price is required"],
    },
    gstPercent: {
      type: Number,
      required: false,
    },

    retailPrice: {
      type: Number,
      required: [false, "Retail price is required"],
    },
    status: {
      type: String,
      enum: ["active", "inactive", "draft"],
      default: "active",
    },
  },
  { timestamps: true },
);

// Compound index for better query performance
RetailProductSchema.index({ category: 1, status: 1 });

export default mongoose.model("RetailProduct", RetailProductSchema);
