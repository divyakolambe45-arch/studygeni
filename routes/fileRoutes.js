import express from "express";
import multer from "multer";
import { storage } from "../services/cloudinaryService.js";
import { uploadFile, getAllFiles } from "../controllers/fileController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ storage });

// Teachers upload, anyone logged in can view
router.post("/", protect, upload.single("file"), uploadFile);
router.get("/", protect, getAllFiles);

export default router;
