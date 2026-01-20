import express from "express";
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/add-product", protect, createProduct);
router.get("/get-all-product", getProducts);
router.put("/update/:id", protect, updateProduct);
router.delete("/delete/:id", protect, deleteProduct);

export default router;
