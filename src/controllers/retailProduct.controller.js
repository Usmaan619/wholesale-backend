// controllers/retailProduct.controller.js
import retailsProduct from "../models/retailsProduct.js";

/**
 * CREATE PRODUCT
 */
export const createProduct = async (req, res) => {
  const product = await retailsProduct.create(req.body);

  res.status(201).json({
    success: true,
    data: product,
  });
};

/**
 * GET ALL PRODUCTS (Pagination + Search + Filter)
 */
export const getProducts = async (req, res) => {
  const products = await retailsProduct.find({});

  const total = await retailsProduct.countDocuments({});

  res.json({
    success: true,
    total,
    data: products,
  });
};

/**
 * GET SINGLE PRODUCT
 */
export const getProductById = async (req, res) => {
  const product = await retailsProduct.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  res.json({
    success: true,
    data: product,
  });
};

/**
 * UPDATE PRODUCT
 */
export const updateProduct = async (req, res) => {
  const product = await retailsProduct.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true },
  );

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  res.json({
    success: true,
    data: product,
  });
};

/**
 * DELETE PRODUCT
 */
export const deleteProduct = async (req, res) => {
  const product = await retailsProduct.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  await product.deleteOne();

  res.json({
    success: true,
    message: "Product deleted successfully",
  });
};
