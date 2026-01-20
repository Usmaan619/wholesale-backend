  // models/Product.js - Add validation and indexes
  import mongoose from "mongoose";

  const ProductSchema = new mongoose.Schema(
    {
      category: {
        type: String,
        required: [false, "Category is required"],
        trim: true,
        index: true,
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
        min: [0, "Purchase price cannot be negative"],
      },
      gstPercent: {
        type: Number,
        required: false,
        min: [0, "GST cannot be negative"],
        max: [28, "GST cannot exceed 28%"],
      },
      wholesalePrices: {
        tier1: {
          type: Number,
          required: false,
          min: [0, "Tier 1 price cannot be negative"],
        },
        tier2: {
          type: Number,
          required: false,
          min: [0, "Tier 2 price cannot be negative"],
        },
        tier3: {
          type: Number,
          required: false,
          min: [0, "Tier 3 price cannot be negative"],
        },
      },
      retailPrice: {
        type: Number,
        required: [false, "Retail price is required"],
        min: [0, "Retail price cannot be negative"],
      },
      status: {
        type: String,
        enum: ["active", "inactive", "draft"],
        default: "active",
      },
    },
    { timestamps: true }
  );

  // Compound index for better query performance
  ProductSchema.index({ category: 1, status: 1 });

  export default mongoose.model("Product", ProductSchema);
