import Category from "../models/Category.js";

/* ================= CREATE ================= */
export const createCategory = async (req, res) => {
  try {
    const { name, note, status } = req.body;

    const exists = await Category.findOne({
      name: name.toUpperCase(),
    });
    if (exists) {
      return res
        .status(409)
        .json({ error: "Category already exists" });
    }

    const category = await Category.create({
      name,
      note,
      status,
    });

    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/* ================= READ (ALL) ================= */
export const getCategories = async (req, res) => {
  try {
    const { status } = req.query;

    const filter = {};
    if (status) filter.status = status;

    const categories = await Category.find(filter).sort({
      name: 1,
    });

    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ================= READ (SINGLE) ================= */
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category)
      return res
        .status(404)
        .json({ error: "Category not found" });

    res.json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ================= UPDATE ================= */
export const updateCategory = async (req, res) => {
  try {
    const { name, note, status } = req.body;

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      {
        ...(name && { name }),
        ...(note !== undefined && { note }),
        ...(status && { status }),
      },
      { new: true, runValidators: true }
    );

    if (!category)
      return res
        .status(404)
        .json({ error: "Category not found" });

    res.json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/* ================= DELETE ================= */
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(
      req.params.id
    );

    if (!category)
      return res
        .status(404)
        .json({ error: "Category not found" });

    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
