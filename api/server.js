import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import videoRoutes from "./routes/video.routes.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/videos", videoRoutes);

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/videoApp")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ DB Error:", err));

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
