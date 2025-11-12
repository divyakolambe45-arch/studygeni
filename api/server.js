import express from "express";
import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import authRoutes from "../routes/authRoutes.js";
import fileRoutes from "../routes/fileRoutes.js";
import aiRoutes from "../routes/aiRoutes.js";

// Load environment variables
dotenv.config({ path: "./.env" });

const app = express();
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("StudyGeni Backend is Running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/ai", aiRoutes);

// Connect DB
connectDB();

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
