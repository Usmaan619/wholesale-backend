import Units from "../models/Units.js";

/* CREATE */
export const createUnit = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Unit name is required" });
    }

    const unit = await Units.create({ name });
    res.status(201).json(unit);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Unit already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

/* READ ALL */
export const getAllUnits = async (_, res) => {
  const units = await Units.find().sort({ createdAt: -1 });
  res.json(units);
};

/* READ BY ID */
export const getUnitById = async (req, res) => {
  const unit = await Units.findById(req.params.id);
  if (!unit) {
    return res.status(404).json({ message: "Unit not found" });
  }
  res.json(unit);
};

/* UPDATE */
export const updateUnit = async (req, res) => {
  const { name } = req.body;

  const unit = await Units.findByIdAndUpdate(
    req.params.id,
    { name },
    { new: true },
  );

  if (!unit) {
    return res.status(404).json({ message: "Unit not found" });
  }

  res.json(unit);
};

/* DELETE */
export const deleteUnit = async (req, res) => {
  const unit = await Units.findByIdAndDelete(req.params.id);

  if (!unit) {
    return res.status(404).json({ message: "Unit not found" });
  }

  res.json({ success: true, message: "Unit deleted" });
};
