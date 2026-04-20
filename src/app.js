import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import retailProductRoutes from "./routes/retailProduct.routes.js";
import retailCategoryRoutes from "./routes/retailcategory.routes.js";
import unitsRoutes from "./routes/unit.routes.js";

const app = express();
app.set("trust proxy", true);
/* =====================
   SECURITY MIDDLEWARES
===================== */

// Helmet – secure HTTP headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);

// Rate Limiter – prevent abuse / DDOS
const apiLimiter = rateLimit({
  windowMs: 2 * 60 * 1000, // 2 minutes
  max: 500, // 500 requests per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests, please try again later",
  },
});

// Apply rate limit to all API routes
app.use("/api", apiLimiter);

/* =====================
   GENERAL MIDDLEWARES
===================== */

app.use(
  cors({
    origin: "*", // later restrict with frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

/* =====================
   ROUTES
===================== */

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);

// retail product routes
app.use("/api/retail-products", retailProductRoutes);
app.use("/api/retail-categories", retailCategoryRoutes);

app.use("/api/units", unitsRoutes);

app.get("/", (req, res) => {
  res.send("🚀 API Running");
});

/* =====================
   ERROR HANDLERS
===================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  console.error("❌ Error:", err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;
