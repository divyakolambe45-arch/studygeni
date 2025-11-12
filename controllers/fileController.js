import File from "../models/File.js";

/**
 * Upload a new study material
 */
export const uploadFile = async (req, res) => {
  try {
    if (!req.file || !req.file.path) {
      return res.status(400).json({ success: false, message: "File missing" });
    }

    const { title, description, subject } = req.body;

    const newFile = await File.create({
      title,
      description,
      subject,
      fileUrl: req.file.path,
      originalName: req.file.originalname,
      createdBy: req.user._id,
    });

    res.status(201).json({ success: true, data: newFile });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * Fetch all uploaded files
 */
export const getAllFiles = async (req, res) => {
  try {
    const files = await File.find().populate("createdBy", "name email role");
    res.json({ success: true, data: files });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
