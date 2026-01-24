import express from "express";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/retailcategory.controller.js";

const router = express.Router();

router.post("/add-retail-category", createCategory); // CREATE
router.get("/get-retail-categories", getCategories); // READ ALL
router.get("/get-retail-category/:id", getCategoryById); // READ ONE
router.put("/update-retail-category/:id", updateCategory); // UPDATE
router.delete("/delete-retail-category/:id", deleteCategory); // DELETE

export default router;
