import express from "express";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";

const router = express.Router();

router.post("/add-category", createCategory); // CREATE
router.get("/get-categories", getCategories); // READ ALL
router.get("/get-category/:id", getCategoryById); // READ ONE
router.put("/update-category/:id", updateCategory); // UPDATE
router.delete("/delete-category/:id", deleteCategory); // DELETE

export default router;
