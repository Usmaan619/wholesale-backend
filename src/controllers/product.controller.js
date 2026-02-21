import Product from "../models/Product.js";
import mongoose from "mongoose";

export const createProduct = async (req, res) => {
  try {
    const {
      category,
      name,
      unit,
      purchasePrice,
      gstPercent,
      wholesalePrices,
      retailPrice,
      status = "active",
      certificationName,
    } = req.body;

    // Basic validation
    if (
      !category ||
      !name ||
      !unit ||
      !purchasePrice ||
      !wholesalePrices ||
      !certificationName
    ) {
      return res.status(400).json({
        message:
          "Category, name, unit, purchasePrice, wholesalePrices, and certificationName are required",
      });
    }

    if (purchasePrice < 0 || gstPercent < 0 || retailPrice < 0) {
      return res.status(400).json({ message: "Prices cannot be negative" });
    }

    const product = await Product.create({
      ...req.body,
      status: status.toLowerCase(),
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("Create product error:", error);

    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: "Product with this name already exists" });
    }

    res.status(500).json({ message: "Server error creating product" });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    const total = await Product.countDocuments();

    res.json({
      products,
      total,
    });
  } catch (error) {
    console.error("Get products error:", error);
    res.status(500).json({ message: "Server error fetching products" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ message: "Server error updating product" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ message: "Server error deleting product" });
  }
};

// import Product from "../models/Product.js";

// export const createProduct = async (req, res) => {
//   const product = await Product.create(req.body);
//   res.json(product);
// };

// export const getProducts = async (req, res) => {
//   const products = await Product.find();
//   res.json(products);
// };

// export const updateProduct = async (req, res) => {
//   const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json(product);
// };

// export const deleteProduct = async (req, res) => {
//   await Product.findByIdAndDelete(req.params.id);
//   res.json({ success: true });
// };
