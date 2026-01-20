import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";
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

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
