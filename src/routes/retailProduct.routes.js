import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/retailProduct.controller.js";

const router = express.Router();

router.post("/create-retail-product", createProduct);

router.get("/get-all-retail-products", getProducts);

router.get("/get-retail-product/:id", getProductById);
router.put("/update-retail-product/:id", updateProduct);

router.delete("/delete-retail-product/:id", deleteProduct);

export default router;
