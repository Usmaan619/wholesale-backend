import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import connectDB from "./config/db.js";
import Units from "./models/Units.js";
// import Category from "./models/Category.js";
// import RetailCategory from "./models/RetailCategory.js";
// import retailsProduct from "./models/retailsProduct.js";
// import { retailPriceList } from "../retailPriceList.js";
// import Product from "./models/Product.js";
// import { productData } from "../product-rlj.js";

connectDB();

// async function uploadProducts() {
//   try {
//     let inserted = 0;
//     let skipped = 0;

//     for (const item of productData.products) {
//       const payload = {
//         category: item.category?.trim(),
//         name: item.name?.trim(),
//         unit: item.unit,
//         gstPercent: Number(item.gstPercent) || 0,
//         wholesalePrices: {
//           tier1: Number(item.wholesalePrices?.tier1) || 0,
//           tier2: Number(item.wholesalePrices?.tier2) || 0,
//           tier3: Number(item.wholesalePrices?.tier3) || 0,
//         },
//         retailPrice: Number(item.retailPrice) || 0,
//         status: item.status || "active",
//       };

//       if (!payload.name) {
//         skipped++;
//         continue;
//       }

//       const exists = await Product.findOne({ name: payload.name });
//       if (exists) {
//         skipped++;
//         continue;
//       }

//       await Product.create(payload);
//       inserted++;
//     }

//     console.log("🎉 DONE");
//     console.log("✅ Inserted:", inserted);
//     console.log("⏭️ Skipped:", skipped);

//     process.exit(0);
//   } catch (err) {
//     console.error("❌ Error:", err.message);
//     process.exit(1);
//   }
// }

// uploadProducts();

// const categories = [
//   { name: "PULSES", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "MILLET", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "RICE & WHEAT", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "MASALA", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "SWEETS", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "HONEY", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "DRY FRUITS", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "SEEDS", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "OTHER ITEMS", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "OILS & GHEE", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "RLJ PRODUCTS", note: "TRANSPORTATION + GST EXTRA" },
//   { name: "HOME MADE AACHAR", note: "TRANSPORTATION + GST EXTRA" },
// ];
// async function seedRetailCategories() {
//   try {
//     /* 🔁 Prevent duplicates */
//     for (const cat of categories) {
//       await RetailCategory.updateOne(
//         { name: cat.name },
//         { $setOnInsert: cat },
//         { upsert: true },
//       );
//     }

//     console.log("✅ Categories seeded successfully");
//     process.exit(0);
//   } catch (error) {
//     console.error("❌ Seeding failed:", error);
//     process.exit(1);
//   }
// }

// seedRetailCategories();

// async function uploadRetailProducts() {
//   try {
//     let inserted = 0;
//     let skipped = 0;

//     for (const item of retailPriceList.retailProduct) {
//       const payload = {
//         category: item.category?.trim(),
//         name: item.name?.trim(),
//         unit: item.unit?.trim(),
//         purchasePrice: Number(item.purchasePrice) || 0,
//         gstPercent: Number(item.gstPercent) || 0,
//         retailPrice: Number(item.retailPrice) || 0,
//         status: item.status || "active",
//       };

//       // 🔴 Name mandatory
//       if (!payload.name) {
//         skipped++;
//         continue;
//       }

//       // 🔁 Duplicate check (unique name)
//       const exists = await retailsProduct.findOne({ name: payload.name });
//       if (exists) {
//         skipped++;
//         continue;
//       }

//       await retailsProduct.create(payload);
//       inserted++;
//     }

//     console.log("🎉 UPLOAD COMPLETED");
//     console.log("✅ Inserted:", inserted);
//     console.log("⏭️ Skipped:", skipped);

//     process.exit(0);
//   } catch (error) {
//     console.error("❌ Upload Error:", error.message);
//     process.exit(1);
//   }
// }

// uploadRetailProducts();

// const units = ["KG", "PCS", "BTL", "GM", "LTR", "PKT"];

// const seedUnits = async () => {
//   try {
//     const data = units.map((u) => ({ name: u }));

//     await Units.insertMany(data, { ordered: false });

//     console.log("✅ Units seeded successfully");
//     process.exit();
//   } catch (error) {
//     console.error("❌ Seeding error", error);
//     process.exit(1);
//   }
// };

// seedUnits();

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
