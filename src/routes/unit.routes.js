import express from "express";

import {
  createUnit,
  getAllUnits,
  getUnitById,
  updateUnit,
  deleteUnit,
} from "../controllers/units.controller.js";

const router = express.Router();

router.post("/create-unit", createUnit);
router.get("/get-all-units", getAllUnits);
router.get("/get-unit/:id", getUnitById);
router.put("/update-unit/:id", updateUnit);
router.delete("/delete-unit/:id", deleteUnit);

export default router;
