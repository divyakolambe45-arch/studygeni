import express from "express";
import { generateFileInsights } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:fileId/insights", protect, generateFileInsights);

export default router;
